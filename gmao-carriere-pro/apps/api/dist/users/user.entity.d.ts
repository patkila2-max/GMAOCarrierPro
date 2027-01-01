import { UserRole } from '../common/enums';
import { Site } from '../sites/site.entity';
import { WorkOrder } from '../work-orders/work-order.entity';
export declare class User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    phone: string;
    siteId: number;
    site: Site;
    isActive: boolean;
    refreshToken: string;
    createdAt: Date;
    updatedAt: Date;
    assignedWorkOrders: WorkOrder[];
    get fullName(): string;
}
