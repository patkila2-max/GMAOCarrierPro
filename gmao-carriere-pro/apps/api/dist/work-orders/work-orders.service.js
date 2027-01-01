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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkOrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const work_order_entity_1 = require("./work-order.entity");
let WorkOrdersService = class WorkOrdersService {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async create(createWorkOrderDto) {
        if (!createWorkOrderDto.woNumber) {
            const now = new Date();
            const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
            const count = await this.workOrdersRepository.count();
            createWorkOrderDto.woNumber = `WO-${ymd}-${String(count + 1).padStart(4, '0')}`;
        }
        const workOrder = this.workOrdersRepository.create(createWorkOrderDto);
        const saved = await this.workOrdersRepository.save(workOrder);
        return Array.isArray(saved) ? saved[0] : saved;
    }
    async findAll() {
        return this.workOrdersRepository.find({
            relations: ['equipment', 'assignedTo'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const workOrder = await this.workOrdersRepository.findOne({
            where: { id },
            relations: ['equipment', 'assignedTo'],
        });
        if (!workOrder) {
            throw new common_1.NotFoundException(`Work Order with ID ${id} not found`);
        }
        return workOrder;
    }
    async update(id, updateWorkOrderDto) {
        const workOrder = await this.findOne(id);
        Object.assign(workOrder, updateWorkOrderDto);
        return this.workOrdersRepository.save(workOrder);
    }
    async remove(id) {
        const workOrder = await this.findOne(id);
        await this.workOrdersRepository.remove(workOrder);
    }
    async findByEquipment(equipmentId) {
        return this.workOrdersRepository.find({
            where: { equipmentId },
            relations: ['equipment'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByTechnician(technicianId) {
        return this.workOrdersRepository.find({
            where: { assignedToId: technicianId },
            relations: ['equipment', 'assignedTo'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByStatus(status) {
        return this.workOrdersRepository.find({
            where: { status: status },
            relations: ['equipment', 'assignedTo'],
            order: { createdAt: 'DESC' },
        });
    }
    async getWorkOrderStatistics() {
        const allWorkOrders = await this.findAll();
        const total = allWorkOrders.length;
        const pending = allWorkOrders.filter(wo => wo.status === 'pending').length;
        const inProgress = allWorkOrders.filter(wo => wo.status === 'in_progress').length;
        const completed = allWorkOrders.filter(wo => wo.status === 'completed').length;
        const closed = allWorkOrders.filter(wo => wo.status === 'closed').length;
        const overdue = allWorkOrders.filter(wo => {
            if (!wo.dueDate)
                return false;
            return new Date(wo.dueDate) < new Date() && wo.status !== 'closed' && wo.status !== 'cancelled';
        }).length;
        return {
            total,
            pending,
            inProgress,
            completed,
            closed,
            overdue,
        };
    }
};
exports.WorkOrdersService = WorkOrdersService;
exports.WorkOrdersService = WorkOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(work_order_entity_1.WorkOrder)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], WorkOrdersService);
//# sourceMappingURL=work-orders.service.js.map