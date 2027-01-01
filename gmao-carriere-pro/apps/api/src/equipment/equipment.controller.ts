import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { EquipmentService } from './equipment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums';

@ApiTags('equipment')
@Controller('equipment')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.SITE_ADMIN, UserRole.MAINTENANCE_MANAGER)
  @ApiOperation({ summary: 'Create new equipment' })
  @ApiResponse({ status: 201, description: 'Equipment created successfully' })
  create(@Body() createEquipmentDto: any) {
    return this.equipmentService.create(createEquipmentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all equipment' })
  @ApiResponse({ status: 200, description: 'List of all equipment' })
  findAll(@Query('siteId') siteId?: string) {
    if (siteId) {
      return this.equipmentService.findBySite(+siteId);
    }
    return this.equipmentService.findAll();
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get equipment statistics' })
  @ApiResponse({ status: 200, description: 'Equipment statistics' })
  getStatistics() {
    return this.equipmentService.getEquipmentStatistics();
  }

  @Get('status/:status')
  @ApiOperation({ summary: 'Get equipment by status' })
  @ApiResponse({ status: 200, description: 'List of equipment by status' })
  findByStatus(@Param('status') status: string) {
    return this.equipmentService.findByStatus(status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get equipment by ID' })
  @ApiResponse({ status: 200, description: 'Equipment details' })
  findOne(@Param('id') id: string) {
    return this.equipmentService.findOne(+id);
  }

  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.SITE_ADMIN, UserRole.MAINTENANCE_MANAGER)
  @ApiOperation({ summary: 'Update equipment' })
  @ApiResponse({ status: 200, description: 'Equipment updated successfully' })
  update(@Param('id') id: string, @Body() updateEquipmentDto: any) {
    return this.equipmentService.update(+id, updateEquipmentDto);
  }

  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.SITE_ADMIN)
  @ApiOperation({ summary: 'Delete equipment' })
  @ApiResponse({ status: 200, description: 'Equipment deleted successfully' })
  remove(@Param('id') id: string) {
    return this.equipmentService.remove(+id);
  }
}
