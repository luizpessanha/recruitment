import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { Job } from '../../job/entities/job.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';

@Entity()
export class JobApplication {
  @PrimaryGeneratedColumn()
  id!: number;
  @ManyToOne(() => Job, { eager: true, nullable: false })
  job!: Job;
  @ManyToOne(() => Candidate, { eager: true, nullable: false })
  candidate!: Candidate;
  @CreateDateColumn()
  appliedAt!: Date;
  @Column({ default: 'em análise' })
  status?: string;
}
