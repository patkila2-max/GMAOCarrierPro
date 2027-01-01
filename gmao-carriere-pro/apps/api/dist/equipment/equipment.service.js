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
exports.EquipmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const equipment_entity_1 = require("./equipment.entity");
let EquipmentService = class EquipmentService {
    constructor(equipmentRepository) {
        this.equipmentRepository = equipmentRepository;
    }
    async create(createEquipmentDto) {
        const equipment = this.equipmentRepository.create(createEquipmentDto);
        const saved = await this.equipmentRepository.save(equipment);
        return Array.isArray(saved) ? saved[0] : saved;
    }
    async findAll() {
        return this.equipmentRepository.find({
            relations: ['site', 'workOrders'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const equipment = await this.equipmentRepository.findOne({
            where: { id },
            relations: ['site', 'workOrders'],
        });
        if (!equipment) {
            throw new common_1.NotFoundException(`Equipment with ID ${id} not found`);
        }
        return equipment;
    }
    async update(id, updateEquipmentDto) {
        const equipment = await this.findOne(id);
        Object.assign(equipment, updateEquipmentDto);
        return this.equipmentRepository.save(equipment);
    }
    async remove(id) {
        const equipment = await this.findOne(id);
        await this.equipmentRepository.remove(equipment);
    }
    async findBySite(siteId) {
        return this.equipmentRepository.find({
            where: { siteId, isActive: true },
            relations: ['site'],
        });
    }
    async findByStatus(status) {
        return this.equipmentRepository.find({
            where: { status: status, isActive: true },
            relations: ['site'],
        });
    }
    async getEquipmentStatistics() {
        const allEquipment = await this.findAll();
        const total = allEquipment.length;
        const active = allEquipment.filter(e => e.status === 'active').length;
        const maintenance = allEquipment.filter(e => e.status === 'maintenance').length;
        const broken = allEquipment.filter(e => e.status === 'broken').length;
        const offline = allEquipment.filter(e => e.status === 'offline').length;
        return {
            total,
            active,
            maintenance,
            broken,
            offline,
            byType: this.groupByType(allEquipment),
        };
    }
    groupByType(equipment) {
        return equipment.reduce((acc, eq) => {
            acc[eq.type] = (acc[eq.type] || 0) + 1;
            return acc;
        }, {});
    }
};
exports.EquipmentService = EquipmentService;
exports.EquipmentService = EquipmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(equipment_entity_1.Equipment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EquipmentService);
//# sourceMappingURL=equipment.service.js.map