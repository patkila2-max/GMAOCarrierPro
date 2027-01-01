import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WorkOrdersService } from './work-orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('work-orders')
@Controller('work-orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WorkOrdersController {
  constructor(private readonly workOrdersService: WorkOrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new work order' })
  @ApiResponse({ status: 201, description: 'Work order created successfully' })
  create(@Body() createWorkOrderDto: any, @Request() req: any) {
    // Auto-attribute creator from JWT if not provided
    if (!createWorkOrderDto.createdBy && req?.user?.userId || req?.user?.sub) {
      createWorkOrderDto.createdBy = req.user.sub;
    }
    return this.workOrdersService.create(createWorkOrderDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all work orders' })
  @ApiResponse({ status: 200, description: 'List of all work orders' })
  findAll() {
    return this.workOrdersService.findAll();
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get work order statistics' })
  @ApiResponse({ status: 200, description: 'Work order statistics' })
  getStatistics() {
    return this.workOrdersService.getWorkOrderStatistics();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get work order by ID' })
  @ApiResponse({ status: 200, description: 'Work order details' })
  findOne(@Param('id') id: string) {
    return this.workOrdersService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update work order' })
  @ApiResponse({ status: 200, description: 'Work order updated successfully' })
  update(@Param('id') id: string, @Body() updateWorkOrderDto: any) {
    return this.workOrdersService.update(+id, updateWorkOrderDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete work order' })
  @ApiResponse({ status: 200, description: 'Work order deleted successfully' })
  remove(@Param('id') id: string) {
    return this.workOrdersService.remove(+id);
  }

  @Get('equipment/:equipmentId')
  @ApiOperation({ summary: 'Get work orders by equipment' })
  @ApiResponse({ status: 200, description: 'List of work orders for equipment' })
  findByEquipment(@Param('equipmentId') equipmentId: string) {
    return this.workOrdersService.findByEquipment(+equipmentId);
  }

  @Get('technician/:technicianId')
  @ApiOperation({ summary: 'Get work orders by technician' })
  @ApiResponse({ status: 200, description: 'List of work orders assigned to technician' })
  findByTechnician(@Param('technicianId') technicianId: string) {
    return this.workOrdersService.findByTechnician(+technicianId);
  }

  @Get('status/:status')
  @ApiOperation({ summary: 'Get work orders by status' })
  @ApiResponse({ status: 200, description: 'List of work orders with specific status' })
  findByStatus(@Param('status') status: string) {
    return this.workOrdersService.findByStatus(status);
  }
}
