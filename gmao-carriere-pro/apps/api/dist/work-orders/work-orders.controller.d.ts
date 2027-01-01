import { WorkOrdersService } from './work-orders.service';
export declare class WorkOrdersController {
    private readonly workOrdersService;
    constructor(workOrdersService: WorkOrdersService);
    create(createWorkOrderDto: any, req: any): Promise<import("./work-order.entity").WorkOrder>;
    findAll(): Promise<import("./work-order.entity").WorkOrder[]>;
    getStatistics(): Promise<any>;
    findOne(id: string): Promise<import("./work-order.entity").WorkOrder>;
    update(id: string, updateWorkOrderDto: any): Promise<import("./work-order.entity").WorkOrder>;
    remove(id: string): Promise<void>;
    findByEquipment(equipmentId: string): Promise<import("./work-order.entity").WorkOrder[]>;
    findByTechnician(technicianId: string): Promise<import("./work-order.entity").WorkOrder[]>;
    findByStatus(status: string): Promise<import("./work-order.entity").WorkOrder[]>;
}
