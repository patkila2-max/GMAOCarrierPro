import { UserRole } from './enums';
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: UserRole;
    phone?: string;
    siteId?: number;
}
export declare class UpdateUserDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: UserRole;
    phone?: string;
    siteId?: number;
    isActive?: boolean;
    password?: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
