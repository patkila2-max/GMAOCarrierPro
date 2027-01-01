"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkOrder = void 0;
const typeorm_1 = require("typeorm");
const equipment_entity_1 = require("../equipment/equipment.entity");
const user_entity_1 = require("../users/user.entity");
const enums_1 = require("../common/enums");
let WorkOrder = class WorkOrder {
};
exports.WorkOrder = WorkOrder;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], WorkOrder.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], WorkOrder.prototype, "woNumber", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WorkOrder.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], WorkOrder.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        enum: enums_1.WorkOrderType,
        default: enums_1.WorkOrderType.CORRECTIVE,
    }),
    __metadata("design:type", String)
], WorkOrder.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        enum: enums_1.WorkOrderPriority,
        default: enums_1.WorkOrderPriority.MEDIUM,
    }),
    __metadata("design:type", String)
], WorkOrder.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        enum: enums_1.WorkOrderStatus,
        default: enums_1.WorkOrderStatus.DRAFT,
    }),
    __metadata("design:type", String)
], WorkOrder.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'equipment_id' }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "equipmentId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => equipment_entity_1.Equipment, (equipment) => equipment.workOrders),
    (0, typeorm_1.JoinColumn)({ name: 'equipment_id' }),
    __metadata("design:type", equipment_entity_1.Equipment)
], WorkOrder.prototype, "equipment", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'assigned_to', nullable: true }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "assignedToId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.assignedWorkOrders),
    (0, typeorm_1.JoinColumn)({ name: 'assigned_to' }),
    __metadata("design:type", user_entity_1.User)
], WorkOrder.prototype, "assignedTo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "createdById", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scheduled_start', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "scheduledStart", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scheduled_end', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "scheduledEnd", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'actual_start', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "actualStart", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'actual_end', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "actualEnd", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'completed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'labor_hours', type: 'real', default: 0 }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "laborHours", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'parts_cost', type: 'real', default: 0 }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "partsCost", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_cost', type: 'real', default: 0 }),
    __metadata("design:type", Number)
], WorkOrder.prototype, "totalCost", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], WorkOrder.prototype, "location", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'failure_code', nullable: true }),
    __metadata("design:type", String)
], WorkOrder.prototype, "failureCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'resolution_notes', type: 'text', nullable: true }),
    __metadata("design:type", String)
], WorkOrder.prototype, "resolutionNotes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'due_date', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], WorkOrder.prototype, "dueDate", void 0);
exports.WorkOrder = WorkOrder = __decorate([
    (0, typeorm_1.Entity)('work_orders')
], WorkOrder);
//# sourceMappingURL=work-order.entity.js.map