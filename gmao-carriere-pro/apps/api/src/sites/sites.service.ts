import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Site } from './site.entity';

@Injectable()
export class SitesService {
  constructor(
    @InjectRepository(Site)
    private sitesRepository: Repository<Site>,
  ) {}

  async create(createSiteDto: any): Promise<Site> {
    const site = this.sitesRepository.create(createSiteDto);
    const saved = await this.sitesRepository.save(site);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async findAll(): Promise<Site[]> {
    return this.sitesRepository.find({
      relations: ['equipment', 'users'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Site> {
    const site = await this.sitesRepository.findOne({
      where: { id },
      relations: ['equipment', 'users'],
    });

    if (!site) {
      throw new NotFoundException(`Site with ID ${id} not found`);
    }

    return site;
  }

  async update(id: number, updateSiteDto: any): Promise<Site> {
    const site = await this.findOne(id);
    Object.assign(site, updateSiteDto);
    return this.sitesRepository.save(site);
  }

  async remove(id: number): Promise<void> {
    const site = await this.findOne(id);
    await this.sitesRepository.remove(site);
  }

  async findActiveSites(): Promise<Site[]> {
    return this.sitesRepository.find({
      where: { isActive: true },
      relations: ['equipment'],
    });
  }

  async getSiteStatistics(siteId: number): Promise<any> {
    const site = await this.findOne(siteId);
    
    const totalEquipment = site.equipment?.length || 0;
    const activeEquipment = site.equipment?.filter(e => e.status === 'active').length || 0;
    const maintenanceEquipment = site.equipment?.filter(e => e.status === 'maintenance').length || 0;
    const brokenEquipment = site.equipment?.filter(e => e.status === 'broken').length || 0;
    const totalUsers = site.users?.length || 0;

    return {
      site,
      statistics: {
        totalEquipment,
        activeEquipment,
        maintenanceEquipment,
        brokenEquipment,
        totalUsers,
      },
    };
  }
}
