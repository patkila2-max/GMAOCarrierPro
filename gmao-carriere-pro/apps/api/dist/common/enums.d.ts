export declare enum UserRole {
    SUPER_ADMIN = "super_admin",
    SITE_ADMIN = "site_admin",
    MAINTENANCE_MANAGER = "maintenance_manager",
    SUPERVISOR = "supervisor",
    TECHNICIAN = "technician",
    OPERATOR = "operator",
    VIEWER = "viewer"
}
export declare enum WorkOrderType {
    CORRECTIVE = "corrective",
    PREVENTIVE = "preventive",
    PREDICTIVE = "predictive",
    INSPECTION = "inspection"
}
export declare enum WorkOrderPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    CRITICAL = "critical"
}
export declare enum WorkOrderStatus {
    DRAFT = "draft",
    PENDING = "pending",
    APPROVED = "approved",
    ASSIGNED = "assigned",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CLOSED = "closed",
    CANCELLED = "cancelled"
}
export declare enum EquipmentStatus {
    ACTIVE = "active",
    MAINTENANCE = "maintenance",
    BROKEN = "broken",
    OFFLINE = "offline",
    RETIRED = "retired"
}
export declare enum EquipmentType {
    EXCAVATOR = "excavator",
    DUMP_TRUCK = "dump_truck",
    LOADER = "loader",
    CRUSHER = "crusher",
    CONVEYOR = "conveyor",
    SCREEN = "screen",
    PUMP = "pump",
    COMPRESSOR = "compressor",
    GENERATOR = "generator",
    DRILL = "drill",
    OTHER = "other"
}
export declare enum MaintenancePlanType {
    TIME_BASED = "time_based",
    USAGE_BASED = "usage_based",
    CONDITION_BASED = "condition_based",
    PREDICTIVE = "predictive"
}
export declare enum NotificationChannel {
    EMAIL = "email",
    SMS = "sms",
    TELEGRAM = "telegram",
    IN_APP = "in_app"
}
export declare enum NotificationPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    URGENT = "urgent"
}
