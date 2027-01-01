import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkOrder } from './work-order.entity';
import { WorkOrderStatus } from '../common/enums';

@Injectable()
export class WorkOrdersService {
  constructor(
    @InjectRepository(WorkOrder)
    private workOrdersRepository: Repository<WorkOrder>,
  ) {}

  async create(createWorkOrderDto: any): Promise<WorkOrder> {
    // Auto-generate WO number if not provided (e.g. WO-20270101-0042)
    if (!createWorkOrderDto.woNumber) {
      const now = new Date();
      const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
      const count = await this.workOrdersRepository.count();
      createWorkOrderDto.woNumber = `WO-${ymd}-${String(count + 1).padStart(4, '0')}`;
    }
    const workOrder = this.workOrdersRepository.create(createWorkOrderDto);
    const saved = await this.workOrdersRepository.save(workOrder);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async findAll(): Promise<WorkOrder[]> {
    return this.workOrdersRepository.find({
      relations: ['equipment', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<WorkOrder> {
    const workOrder = await this.workOrdersRepository.findOne({
      where: { id },
      relations: ['equipment', 'assignedTo'],
    });

    if (!workOrder) {
      throw new NotFoundException(`Work Order with ID ${id} not found`);
    }

    return workOrder;
  }

  async update(id: number, updateWorkOrderDto: any): Promise<WorkOrder> {
    const workOrder = await this.findOne(id);
    Object.assign(workOrder, updateWorkOrderDto);
    return this.workOrdersRepository.save(workOrder);
  }

  async remove(id: number): Promise<void> {
    const workOrder = await this.findOne(id);
    await this.workOrdersRepository.remove(workOrder);
  }

  async findByEquipment(equipmentId: number): Promise<WorkOrder[]> {
    return this.workOrdersRepository.find({
      where: { equipmentId },
      relations: ['equipment'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByTechnician(technicianId: number): Promise<WorkOrder[]> {
    return this.workOrdersRepository.find({
      where: { assignedToId: technicianId },
      relations: ['equipment', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: string): Promise<WorkOrder[]> {
    return this.workOrdersRepository.find({
      where: { status: status as WorkOrderStatus },
      relations: ['equipment', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  async getWorkOrderStatistics(): Promise<any> {
    const allWorkOrders = await this.findAll();
    
    const total = allWorkOrders.length;
    const pending = allWorkOrders.filter(wo => wo.status === 'pending').length;
    const inProgress = allWorkOrders.filter(wo => wo.status === 'in_progress').length;
    const completed = allWorkOrders.filter(wo => wo.status === 'completed').length;
    const closed = allWorkOrders.filter(wo => wo.status === 'closed').length;
    const overdue = allWorkOrders.filter(wo => {
      if (!wo.dueDate) return false;
      return new Date(wo.dueDate) < new Date() && wo.status !== 'closed' && wo.status !== 'cancelled';
    }).length;

    return {
      total,
      pending,
      inProgress,
      completed,
      closed,
      overdue,
    };
  }
}
