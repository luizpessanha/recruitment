import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JobApplication } from '../entities/job-application.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';
import { Job } from '../../job/entities/job.entity';
import { CreateJobApplicationDto } from '../dto/create-job-application.dto';

@Injectable()
export class JobApplicationService {
  constructor(
    @InjectRepository(JobApplication)
    private readonly jobApplicationRepository: Repository<JobApplication>,
    @InjectRepository(Candidate)
    private readonly candidateRepository: Repository<Candidate>,
    @InjectRepository(Job)
    private readonly jobRepository: Repository<Job>,
  ) {}

  async create(dto: CreateJobApplicationDto): Promise<JobApplication> {
    const candidate = await this.candidateRepository.findOneBy({
      id: dto.candidateId,
    });

    if (!candidate) throw new NotFoundException('Candidate not found');
    const job = await this.jobRepository.findOneBy({ id: dto.jobId });
    console.log('JOB:', job);

    if (!job) throw new NotFoundException('Job not found');

    const jobApplication = this.jobApplicationRepository.create({
      candidate,
      job,
    });

    return this.jobApplicationRepository.save(jobApplication);
  }

  async findAll(): Promise<JobApplication[]> {
    return this.jobApplicationRepository.find();
  }

  async findOne(id: number): Promise<JobApplication> {
    const app = await this.jobApplicationRepository.findOne({ where: { id } });
    if (!app) throw new NotFoundException('JobApplication not found');
    return app;
  }

  async remove(id: number): Promise<void> {
    const result = await this.jobApplicationRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException('JobApplication not found');
  }
}
