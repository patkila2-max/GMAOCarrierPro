import { Equipment } from '../equipment/equipment.entity';
import { User } from '../users/user.entity';
export declare class Site {
    id: number;
    code: string;
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    address: string;
    contactEmail: string;
    contactPhone: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    equipment: Equipment[];
    users: User[];
}
