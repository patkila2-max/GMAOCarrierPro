"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationPriority = exports.NotificationChannel = exports.MaintenancePlanType = exports.EquipmentType = exports.EquipmentStatus = exports.WorkOrderStatus = exports.WorkOrderPriority = exports.WorkOrderType = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["SUPER_ADMIN"] = "super_admin";
    UserRole["SITE_ADMIN"] = "site_admin";
    UserRole["MAINTENANCE_MANAGER"] = "maintenance_manager";
    UserRole["SUPERVISOR"] = "supervisor";
    UserRole["TECHNICIAN"] = "technician";
    UserRole["OPERATOR"] = "operator";
    UserRole["VIEWER"] = "viewer";
})(UserRole || (exports.UserRole = UserRole = {}));
var WorkOrderType;
(function (WorkOrderType) {
    WorkOrderType["CORRECTIVE"] = "corrective";
    WorkOrderType["PREVENTIVE"] = "preventive";
    WorkOrderType["PREDICTIVE"] = "predictive";
    WorkOrderType["INSPECTION"] = "inspection";
})(WorkOrderType || (exports.WorkOrderType = WorkOrderType = {}));
var WorkOrderPriority;
(function (WorkOrderPriority) {
    WorkOrderPriority["LOW"] = "low";
    WorkOrderPriority["MEDIUM"] = "medium";
    WorkOrderPriority["HIGH"] = "high";
    WorkOrderPriority["CRITICAL"] = "critical";
})(WorkOrderPriority || (exports.WorkOrderPriority = WorkOrderPriority = {}));
var WorkOrderStatus;
(function (WorkOrderStatus) {
    WorkOrderStatus["DRAFT"] = "draft";
    WorkOrderStatus["PENDING"] = "pending";
    WorkOrderStatus["APPROVED"] = "approved";
    WorkOrderStatus["ASSIGNED"] = "assigned";
    WorkOrderStatus["IN_PROGRESS"] = "in_progress";
    WorkOrderStatus["COMPLETED"] = "completed";
    WorkOrderStatus["CLOSED"] = "closed";
    WorkOrderStatus["CANCELLED"] = "cancelled";
})(WorkOrderStatus || (exports.WorkOrderStatus = WorkOrderStatus = {}));
var EquipmentStatus;
(function (EquipmentStatus) {
    EquipmentStatus["ACTIVE"] = "active";
    EquipmentStatus["MAINTENANCE"] = "maintenance";
    EquipmentStatus["BROKEN"] = "broken";
    EquipmentStatus["OFFLINE"] = "offline";
    EquipmentStatus["RETIRED"] = "retired";
})(EquipmentStatus || (exports.EquipmentStatus = EquipmentStatus = {}));
var EquipmentType;
(function (EquipmentType) {
    EquipmentType["EXCAVATOR"] = "excavator";
    EquipmentType["DUMP_TRUCK"] = "dump_truck";
    EquipmentType["LOADER"] = "loader";
    EquipmentType["CRUSHER"] = "crusher";
    EquipmentType["CONVEYOR"] = "conveyor";
    EquipmentType["SCREEN"] = "screen";
    EquipmentType["PUMP"] = "pump";
    EquipmentType["COMPRESSOR"] = "compressor";
    EquipmentType["GENERATOR"] = "generator";
    EquipmentType["DRILL"] = "drill";
    EquipmentType["OTHER"] = "other";
})(EquipmentType || (exports.EquipmentType = EquipmentType = {}));
var MaintenancePlanType;
(function (MaintenancePlanType) {
    MaintenancePlanType["TIME_BASED"] = "time_based";
    MaintenancePlanType["USAGE_BASED"] = "usage_based";
    MaintenancePlanType["CONDITION_BASED"] = "condition_based";
    MaintenancePlanType["PREDICTIVE"] = "predictive";
})(MaintenancePlanType || (exports.MaintenancePlanType = MaintenancePlanType = {}));
var NotificationChannel;
(function (NotificationChannel) {
    NotificationChannel["EMAIL"] = "email";
    NotificationChannel["SMS"] = "sms";
    NotificationChannel["TELEGRAM"] = "telegram";
    NotificationChannel["IN_APP"] = "in_app";
})(NotificationChannel || (exports.NotificationChannel = NotificationChannel = {}));
var NotificationPriority;
(function (NotificationPriority) {
    NotificationPriority["LOW"] = "low";
    NotificationPriority["MEDIUM"] = "medium";
    NotificationPriority["HIGH"] = "high";
    NotificationPriority["URGENT"] = "urgent";
})(NotificationPriority || (exports.NotificationPriority = NotificationPriority = {}));
//# sourceMappingURL=enums.js.map