import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Equipment } from '../equipment/equipment.entity';
import { User } from '../users/user.entity';
import { WorkOrderType, WorkOrderPriority, WorkOrderStatus } from '../common/enums';

@Entity('work_orders')
export class WorkOrder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  woNumber: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: WorkOrderType,
    default: WorkOrderType.CORRECTIVE,
  })
  type: WorkOrderType;

  @Column({
    type: 'enum',
    enum: WorkOrderPriority,
    default: WorkOrderPriority.MEDIUM,
  })
  priority: WorkOrderPriority;

  @Column({
    type: 'enum',
    enum: WorkOrderStatus,
    default: WorkOrderStatus.DRAFT,
  })
  status: WorkOrderStatus;

  @Column({ name: 'equipment_id' })
  equipmentId: number;

  @ManyToOne(() => Equipment, (equipment) => equipment.workOrders)
  @JoinColumn({ name: 'equipment_id' })
  equipment: Equipment;

  @Column({ name: 'assigned_to', nullable: true })
  assignedToId: number;

  @ManyToOne(() => User, (user) => user.assignedWorkOrders)
  @JoinColumn({ name: 'assigned_to' })
  assignedTo: User;

  @Column({ name: 'created_by' })
  createdById: number;

  @Column({ name: 'scheduled_start', type: 'timestamp', nullable: true })
  scheduledStart: Date;

  @Column({ name: 'scheduled_end', type: 'timestamp', nullable: true })
  scheduledEnd: Date;

  @Column({ name: 'actual_start', type: 'timestamp', nullable: true })
  actualStart: Date;

  @Column({ name: 'actual_end', type: 'timestamp', nullable: true })
  actualEnd: Date;

  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt: Date;

  @Column({ name: 'labor_hours', type: 'decimal', precision: 10, scale: 2, default: 0 })
  laborHours: number;

  @Column({ name: 'parts_cost', type: 'decimal', precision: 10, scale: 2, default: 0 })
  partsCost: number;

  @Column({ name: 'total_cost', type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalCost: number;

  @Column({ nullable: true })
  location: string;

  @Column({ name: 'failure_code', nullable: true })
  failureCode: string;

  @Column({ name: 'resolution_notes', type: 'text', nullable: true })
  resolutionNotes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'due_date', type: 'date', nullable: true })
  dueDate: Date;
}
