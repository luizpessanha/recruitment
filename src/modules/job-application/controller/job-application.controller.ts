import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { JobApplicationService } from '../service/job-application.service';
import { CreateJobApplicationDto } from '../dto/create-job-application.dto';
import { JobApplication } from '../entities/job-application.entity';

@Controller('job-applications')
export class JobApplicationController {
  constructor(private readonly jobApplicationService: JobApplicationService) {}

  @Post()
  async create(@Body() dto: CreateJobApplicationDto): Promise<JobApplication> {
    return this.jobApplicationService.create(dto);
  }

  @Get()
  async findAll(): Promise<JobApplication[]> {
    return this.jobApplicationService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<JobApplication> {
    return this.jobApplicationService.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.jobApplicationService.remove(id);
  }
}
