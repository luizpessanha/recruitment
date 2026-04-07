import { JobApplication } from '../../job-application/entities/job-application.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity()
export class Candidate {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column()
  name!: string;
  @Column({ unique: true })
  email!: string;
  @Column({ nullable: true })
  phone!: string;
  @Column({ nullable: true })
  resumeUrl!: string;
  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => JobApplication, (jobApplication) => jobApplication.candidate)
  jobApplications!: JobApplication[];
  // Adicione outros campos conforme a necessidade do seu projeto
}
