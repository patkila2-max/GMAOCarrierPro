import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipment } from './equipment.entity';
import { EquipmentStatus } from '../common/enums';

@Injectable()
export class EquipmentService {
  constructor(
    @InjectRepository(Equipment)
    private equipmentRepository: Repository<Equipment>,
  ) {}

  async create(createEquipmentDto: any): Promise<Equipment> {
    const equipment = this.equipmentRepository.create(createEquipmentDto);
    const saved = await this.equipmentRepository.save(equipment);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async findAll(): Promise<Equipment[]> {
    return this.equipmentRepository.find({
      relations: ['site', 'workOrders'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Equipment> {
    const equipment = await this.equipmentRepository.findOne({
      where: { id },
      relations: ['site', 'workOrders'],
    });

    if (!equipment) {
      throw new NotFoundException(`Equipment with ID ${id} not found`);
    }

    return equipment;
  }

  async update(id: number, updateEquipmentDto: any): Promise<Equipment> {
    const equipment = await this.findOne(id);
    Object.assign(equipment, updateEquipmentDto);
    return this.equipmentRepository.save(equipment);
  }

  async remove(id: number): Promise<void> {
    const equipment = await this.findOne(id);
    await this.equipmentRepository.remove(equipment);
  }

  async findBySite(siteId: number): Promise<Equipment[]> {
    return this.equipmentRepository.find({
      where: { siteId, isActive: true },
      relations: ['site'],
    });
  }

  async findByStatus(status: string): Promise<Equipment[]> {
    return this.equipmentRepository.find({
      where: { status: status as EquipmentStatus, isActive: true },
      relations: ['site'],
    });
  }

  async getEquipmentStatistics(): Promise<any> {
    const allEquipment = await this.findAll();
    
    const total = allEquipment.length;
    const active = allEquipment.filter(e => e.status === 'active').length;
    const maintenance = allEquipment.filter(e => e.status === 'maintenance').length;
    const broken = allEquipment.filter(e => e.status === 'broken').length;
    const offline = allEquipment.filter(e => e.status === 'offline').length;

    return {
      total,
      active,
      maintenance,
      broken,
      offline,
      byType: this.groupByType(allEquipment),
    };
  }

  private groupByType(equipment: Equipment[]): any {
    return equipment.reduce((acc, eq) => {
      acc[eq.type] = (acc[eq.type] || 0) + 1;
      return acc;
    }, {});
  }
}
