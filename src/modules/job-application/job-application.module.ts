import { Module } from '@nestjs/common';
import { JobApplicationService } from './service/job-application.service';
import { JobApplicationController } from './controller/job-application.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Candidate } from '../candidate/entities/candidate.entity';
import { Job } from '../job/entities/job.entity';
import { JobApplication } from './entities/job-application.entity';

@Module({
  imports: [TypeOrmModule.forFeature([JobApplication, Candidate, Job])],
  controllers: [JobApplicationController],
  providers: [JobApplicationService],
  exports: [JobApplicationService],
})
export class JobApplicationModule {}
