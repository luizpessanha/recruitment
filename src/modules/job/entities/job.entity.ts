import { JobApplication } from '../../job-application/entities/job-application.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class Job {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column()
  title!: string;
  @Column()
  description!: string;

  @OneToMany(() => JobApplication, (jobApplication) => jobApplication.job)
  jobApplications!: JobApplication[];
}
