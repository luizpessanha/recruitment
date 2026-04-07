import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CandidateModule } from '../candidate.module';
import { databaseConfig } from '../../../database/data-source';
import { DataSource } from 'typeorm';
import { Job } from '../../job/entities/job.entity';
import { JobApplication } from '../../job-application/entities/job-application.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';


describe('CandidateController (e2e)', () => {
  let app: INestApplication;
    let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          ...databaseConfig,
          synchronize: false, // ou true só para testes
        }),
        CandidateModule,
      ],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
        dataSource = app.get(DataSource);
  });

  beforeEach(async () => {

  await dataSource.getRepository(JobApplication).query('TRUNCATE TABLE "job_application" RESTART IDENTITY CASCADE;');
  await dataSource.getRepository(Job).query('TRUNCATE TABLE "job" RESTART IDENTITY CASCADE;');
  await dataSource.getRepository(Candidate).query('TRUNCATE TABLE "candidate" RESTART IDENTITY CASCADE;');
  });

  afterAll(async () => {
    await app.close();
  });
  it('POST /candidate - deve criar um candidato', async () => {
    const res = await request(app.getHttpServer())
      .post('/candidates')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '123456789',
        resumeUrl: 'http://example.com/resume.pdf',
        createdAt: new Date(),
      })
      .expect(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('John Doe');
  });
  it('GET /candidate - deve listar candidatos', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send({ name: 'Jane', email: 'jane@example.com' });
    const res = await request(app.getHttpServer())
      .get('/candidates')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });
  // Adicione outros testes para GET /candidate/:id, PATCH, DELETE, etc.
});
