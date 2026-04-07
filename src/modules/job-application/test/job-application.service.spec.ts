import { Test, TestingModule } from '@nestjs/testing';
import { JobApplicationService } from '../service/job-application.service';
import { getRepositoryToken } from '@nestjs/typeorm';

import { JobApplication } from '../entities/job-application.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';
import { Job } from '../../job/entities/job.entity';

describe('JobApplicationService', () => {
  let service: JobApplicationService;



beforeEach(async () => {
  const module: TestingModule = await Test.createTestingModule({
    providers: [
      JobApplicationService,
      { provide: getRepositoryToken(JobApplication), useValue: {} },
      { provide: getRepositoryToken(Candidate), useValue: {} },
      { provide: getRepositoryToken(Job), useValue: {} },
    ],
  }).compile();
  service = module.get<JobApplicationService>(JobApplicationService);
});

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
