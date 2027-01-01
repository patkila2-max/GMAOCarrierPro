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
exports.WorkOrdersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const work_orders_service_1 = require("./work-orders.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let WorkOrdersController = class WorkOrdersController {
    constructor(workOrdersService) {
        this.workOrdersService = workOrdersService;
    }
    create(createWorkOrderDto, req) {
        if (!createWorkOrderDto.createdBy && req?.user?.userId || req?.user?.sub) {
            createWorkOrderDto.createdBy = req.user.sub;
        }
        return this.workOrdersService.create(createWorkOrderDto);
    }
    findAll() {
        return this.workOrdersService.findAll();
    }
    getStatistics() {
        return this.workOrdersService.getWorkOrderStatistics();
    }
    findOne(id) {
        return this.workOrdersService.findOne(+id);
    }
    update(id, updateWorkOrderDto) {
        return this.workOrdersService.update(+id, updateWorkOrderDto);
    }
    remove(id) {
        return this.workOrdersService.remove(+id);
    }
    findByEquipment(equipmentId) {
        return this.workOrdersService.findByEquipment(+equipmentId);
    }
    findByTechnician(technicianId) {
        return this.workOrdersService.findByTechnician(+technicianId);
    }
    findByStatus(status) {
        return this.workOrdersService.findByStatus(status);
    }
};
exports.WorkOrdersController = WorkOrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new work order' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Work order created successfully' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all work orders' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of all work orders' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('statistics'),
    (0, swagger_1.ApiOperation)({ summary: 'Get work order statistics' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Work order statistics' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "getStatistics", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get work order by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Work order details' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update work order' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Work order updated successfully' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete work order' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Work order deleted successfully' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('equipment/:equipmentId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get work orders by equipment' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of work orders for equipment' }),
    __param(0, (0, common_1.Param)('equipmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "findByEquipment", null);
__decorate([
    (0, common_1.Get)('technician/:technicianId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get work orders by technician' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of work orders assigned to technician' }),
    __param(0, (0, common_1.Param)('technicianId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "findByTechnician", null);
__decorate([
    (0, common_1.Get)('status/:status'),
    (0, swagger_1.ApiOperation)({ summary: 'Get work orders by status' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of work orders with specific status' }),
    __param(0, (0, common_1.Param)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkOrdersController.prototype, "findByStatus", null);
exports.WorkOrdersController = WorkOrdersController = __decorate([
    (0, swagger_1.ApiTags)('work-orders'),
    (0, common_1.Controller)('work-orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [work_orders_service_1.WorkOrdersService])
], WorkOrdersController);
//# sourceMappingURL=work-orders.controller.js.map