import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { AppDataSource } from '../config/data-source';
import { Machine } from './Machine';

export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type AlertStatus = 'open' | 'acknowledged' | 'resolved';

@Entity()
export class Alert {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Machine, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'machineId' })
  machine: Machine;

  @Column()
  machineId: number;

  @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'critical'] })
  severity: Severity;

  @Column({ type: 'text' })
  message: string;

  @Column({
    type: 'enum',
    enum: ['open', 'acknowledged', 'resolved'],
    default: 'open',
  })
  status: AlertStatus;

  @CreateDateColumn()
  createdAt: Date;
}

const TRANSITIONS: Record<AlertStatus, AlertStatus | null> = {
  open: 'acknowledged',
  acknowledged: 'resolved',
  resolved: null,
};

const repo = () => AppDataSource.getRepository(Alert);

export interface AlertFilters {
  machineId?: string;
  severity?: string;
  status?: string;
}

export const findAlerts = async (filters: AlertFilters): Promise<Alert[]> => {
  const qb = repo()
    .createQueryBuilder('alert')
    .leftJoinAndSelect('alert.machine', 'machine')
    .orderBy('alert.createdAt', 'DESC');

  if (filters.machineId) qb.andWhere('alert.machineId = :machineId', { machineId: filters.machineId });
  if (filters.severity) qb.andWhere('alert.severity = :severity', { severity: filters.severity });
  if (filters.status) qb.andWhere('alert.status = :status', { status: filters.status });

  return qb.getMany();
};

export const createAlert = async (
  machineId: number,
  severity: string,
  message: string,
): Promise<Alert> => {
  const alert = repo().create({ machineId, severity, message, status: 'open' });
  const saved = await repo().save(alert);
  return repo().findOne({ where: { id: saved.id }, relations: ['machine'] }) as Promise<Alert>;
};

export const advanceAlertStatus = async (
  id: number,
  requested: AlertStatus,
): Promise<{ alert: Alert } | { error: string; code: 404 | 400 }> => {
  const alert = await repo().findOneBy({ id });
  if (!alert) return { error: 'Alert not found', code: 404 };

  const next = TRANSITIONS[alert.status];
  if (requested !== next) {
    return { error: `Invalid transition: ${alert.status} → ${requested}`, code: 400 };
  }

  alert.status = requested;
  const saved = await repo().save(alert);
  const result = await repo().findOne({ where: { id: saved.id }, relations: ['machine'] }) as Alert;
  return { alert: result };
};

export const removeAlert = async (id: number): Promise<boolean> => {
  const result = await repo().delete(id);
  return (result.affected ?? 0) > 0;
};
