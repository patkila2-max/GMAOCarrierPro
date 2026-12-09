import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { SitesService } from './sites.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums';

@ApiTags('sites')
@Controller('sites')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class SitesController {
  constructor(private readonly sitesService: SitesService) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.SITE_ADMIN)
  @ApiOperation({ summary: 'Create a new site' })
  @ApiResponse({ status: 201, description: 'Site created successfully' })
  create(@Body() createSiteDto: any) {
    return this.sitesService.create(createSiteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all sites' })
  @ApiResponse({ status: 200, description: 'List of all sites' })
  findAll() {
    return this.sitesService.findAll();
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active sites only' })
  @ApiResponse({ status: 200, description: 'List of active sites' })
  findActive() {
    return this.sitesService.findActiveSites();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get site by ID' })
  @ApiResponse({ status: 200, description: 'Site details' })
  findOne(@Param('id') id: string) {
    return this.sitesService.findOne(+id);
  }

  @Get(':id/statistics')
  @ApiOperation({ summary: 'Get site statistics' })
  @ApiResponse({ status: 200, description: 'Site statistics' })
  getStatistics(@Param('id') id: string) {
    return this.sitesService.getSiteStatistics(+id);
  }

  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.SITE_ADMIN)
  @ApiOperation({ summary: 'Update site' })
  @ApiResponse({ status: 200, description: 'Site updated successfully' })
  update(@Param('id') id: string, @Body() updateSiteDto: any) {
    return this.sitesService.update(+id, updateSiteDto);
  }

  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete site' })
  @ApiResponse({ status: 200, description: 'Site deleted successfully' })
  remove(@Param('id') id: string) {
    return this.sitesService.remove(+id);
  }
}
