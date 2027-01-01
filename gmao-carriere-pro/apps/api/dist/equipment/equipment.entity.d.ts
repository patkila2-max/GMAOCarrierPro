import { Site } from '../sites/site.entity';
import { WorkOrder } from '../work-orders/work-order.entity';
import { EquipmentStatus, EquipmentType } from '../common/enums';
export declare class Equipment {
    id: number;
    code: string;
    name: string;
    type: EquipmentType;
    status: EquipmentStatus;
    siteId: number;
    site: Site;
    area: string;
    section: string;
    manufacturer: string;
    model: string;
    serialNumber: string;
    purchaseDate: Date;
    warrantyExpiry: Date;
    value: number;
    operatingHours: number;
    lastMaintenanceDate: Date;
    nextMaintenanceDate: Date;
    isActive: boolean;
    priority: string;
    createdAt: Date;
    updatedAt: Date;
    workOrders: WorkOrder[];
}
