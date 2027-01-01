import { Repository } from 'typeorm';
import { WorkOrder } from './work-order.entity';
export declare class WorkOrdersService {
    private workOrdersRepository;
    constructor(workOrdersRepository: Repository<WorkOrder>);
    create(createWorkOrderDto: any): Promise<WorkOrder>;
    findAll(): Promise<WorkOrder[]>;
    findOne(id: number): Promise<WorkOrder>;
    update(id: number, updateWorkOrderDto: any): Promise<WorkOrder>;
    remove(id: number): Promise<void>;
    findByEquipment(equipmentId: number): Promise<WorkOrder[]>;
    findByTechnician(technicianId: number): Promise<WorkOrder[]>;
    findByStatus(status: string): Promise<WorkOrder[]>;
    getWorkOrderStatistics(): Promise<any>;
}
