import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { AppDataSource } from '../config/data-source';
import { Alert } from './Alert';

@Entity()
export class Machine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 200 })
  location: string;

  @OneToMany(() => Alert, (alert) => alert.machine)
  alerts: Alert[];
}

export const findMachines = async (): Promise<Machine[]> => {
  return AppDataSource.getRepository(Machine).find();
};
