import { Repository } from 'typeorm';
import { Equipment } from './equipment.entity';
export declare class EquipmentService {
    private equipmentRepository;
    constructor(equipmentRepository: Repository<Equipment>);
    create(createEquipmentDto: any): Promise<Equipment>;
    findAll(): Promise<Equipment[]>;
    findOne(id: number): Promise<Equipment>;
    update(id: number, updateEquipmentDto: any): Promise<Equipment>;
    remove(id: number): Promise<void>;
    findBySite(siteId: number): Promise<Equipment[]>;
    findByStatus(status: string): Promise<Equipment[]>;
    getEquipmentStatistics(): Promise<any>;
    private groupByType;
}
