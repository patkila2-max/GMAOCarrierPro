import { EquipmentService } from './equipment.service';
export declare class EquipmentController {
    private readonly equipmentService;
    constructor(equipmentService: EquipmentService);
    create(createEquipmentDto: any): Promise<import("./equipment.entity").Equipment>;
    findAll(siteId?: string): Promise<import("./equipment.entity").Equipment[]>;
    getStatistics(): Promise<any>;
    findByStatus(status: string): Promise<import("./equipment.entity").Equipment[]>;
    findOne(id: string): Promise<import("./equipment.entity").Equipment>;
    update(id: string, updateEquipmentDto: any): Promise<import("./equipment.entity").Equipment>;
    remove(id: string): Promise<void>;
}
