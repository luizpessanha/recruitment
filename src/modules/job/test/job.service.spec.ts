import { Test, TestingModule } from '@nestjs/testing';
import { JobService } from '../service/job.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Job } from '../entities/job.entity';

describe('JobService', () => {
  let service: JobService;


  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JobService,
        {
          provide: getRepositoryToken(Job),
          useValue: {
            // mocks dos métodos usados no service
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            // ...adicione outros métodos se necessário
          },
        },
      ],
    }).compile();

    service = module.get<JobService>(JobService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
