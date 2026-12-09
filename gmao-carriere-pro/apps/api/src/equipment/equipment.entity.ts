import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Site } from '../sites/site.entity';
import { WorkOrder } from '../work-orders/work-order.entity';
import { EquipmentStatus, EquipmentType } from '../common/enums';

@Entity('equipment')
export class Equipment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: EquipmentType,
    default: EquipmentType.OTHER,
  })
  type: EquipmentType;

  @Column({
    type: 'enum',
    enum: EquipmentStatus,
    default: EquipmentStatus.ACTIVE,
  })
  status: EquipmentStatus;

  @Column({ name: 'site_id' })
  siteId: number;

  @ManyToOne(() => Site, (site) => site.equipment)
  @JoinColumn({ name: 'site_id' })
  site: Site;

  @Column({ nullable: true })
  area: string;

  @Column({ nullable: true })
  section: string;

  @Column({ nullable: true })
  manufacturer: string;

  @Column({ name: 'model', nullable: true })
  model: string;

  @Column({ name: 'serial_number', nullable: true })
  serialNumber: string;

  @Column({ name: 'purchase_date', type: 'date', nullable: true })
  purchaseDate: Date;

  @Column({ name: 'warranty_expiry', type: 'date', nullable: true })
  warrantyExpiry: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  value: number;

  @Column({ name: 'operating_hours', type: 'decimal', precision: 10, scale: 2, default: 0 })
  operatingHours: number;

  @Column({ name: 'last_maintenance_date', type: 'date', nullable: true })
  lastMaintenanceDate: Date;

  @Column({ name: 'next_maintenance_date', type: 'date', nullable: true })
  nextMaintenanceDate: Date;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ nullable: true })
  priority: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => WorkOrder, (workOrder) => workOrder.equipment)
  workOrders: WorkOrder[];
}
