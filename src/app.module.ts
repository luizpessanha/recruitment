import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { databaseConfig } from './database/data-source';

import { JobModule } from './modules/job/job.module';
import { CandidateModule } from './modules/candidate/candidate.module';
import { JobApplicationModule } from './modules/job-application/job-application.module';

dotenv.config({
  path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
});

@Module({
  imports: [TypeOrmModule.forRoot(databaseConfig), JobModule, CandidateModule, JobApplicationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
