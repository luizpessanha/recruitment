import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJobDto } from '../dto/create-job.dto';
import { UpdateJobDto } from '../dto/update-job.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job } from '../entities/job.entity';

@Injectable()
export class JobService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepository: Repository<Job>,
  ) {}
  async create(createJobDto: CreateJobDto): Promise<Job> {
    const job = await this.jobRepository.create(createJobDto);
    return await this.jobRepository.save(job);
  }

  async findAll(): Promise<Job[]> {
    return await this.jobRepository.find();
  }

  async findOne(id: number): Promise<Job | null> {
    const job = await this.jobRepository.findOneBy({ id });

    if (!job) {
      throw new NotFoundException(`Job com id ${id} não encontrado!`);
    }

    return job;
  }

  async update(id: number, updateJobDto: UpdateJobDto): Promise<Job | null> {
    await this.jobRepository.update(id, updateJobDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.jobRepository.delete({ id });
    return result.affected === 1;
  }
}
