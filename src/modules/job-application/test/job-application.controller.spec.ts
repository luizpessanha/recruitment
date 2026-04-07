import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../app.module';
import { DataSource } from 'typeorm';
import { JobApplication } from '../entities/job-application.entity';
import { Job } from '../../job/entities/job.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';


describe('JobApplicationController (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let candidateId: number;
  let jobId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
    dataSource = app.get(DataSource);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    await dataSource
      .getRepository(JobApplication)
      .query('TRUNCATE TABLE "job_application" RESTART IDENTITY CASCADE;');
    await dataSource
      .getRepository(Job)
      .query('TRUNCATE TABLE "job" RESTART IDENTITY CASCADE;');
    await dataSource
      .getRepository(Candidate)
      .query('TRUNCATE TABLE "candidate" RESTART IDENTITY CASCADE;');

    // Cria um candidato e um job para usar nos testes

    const candidateRes = await request(app.getHttpServer())
      .post('/candidates')
      .send({
        name: 'John Doe',
        email: `john${Date.now()}@example.com`,
        phone: '123456789',
        resumeUrl: 'http://example.com/resume.pdf',
        createdAt: new Date(),
      })
      .expect(201);
    candidateId = candidateRes.body.id;

    const jobRes = await request(app.getHttpServer())
      .post('/jobs')
      .send({ title: 'Vaga Teste', description: 'Descrição' })
      .expect(201);

    jobId = jobRes.body.id;
  });

  afterAll(async () => {
    // Limpa todas as tabelas do banco de testes
    // const entities = dataSource.entityMetadatas;
    // for (const entity of entities) {
    //   const repository = dataSource.getRepository(entity.name);
    //   await repository.query(`TRUNCATE TABLE "${entity.tableName}" RESTART IDENTITY CASCADE;`);
    // }
    await app.close();
  });

  it('deve criar uma candidatura com sucesso', async () => {
    const res = await request(app.getHttpServer())
      .post('/job-applications')
      .send({ candidateId, jobId })
      .expect(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.candidate.id).toBe(candidateId);
    expect(res.body.job.id).toBe(jobId);
  });
  it('deve retornar erro se candidateId estiver vazio', async () => {
    const res = await request(app.getHttpServer())
      .post('/job-applications')
      .send({ jobId })
      .expect(400);
    expect(res.body.message).toContain('candidateId não pode ser vazio');
  });
  it('deve retornar erro se jobId estiver vazio', async () => {
    const res = await request(app.getHttpServer())
      .post('/job-applications')
      .send({ candidateId })
      .expect(400);
    expect(res.body.message).toContain('jobId não pode ser vazio');
  });

  it('deve buscar todas as candidaturas', async () => {
    const res = await request(app.getHttpServer())
      .get('/job-applications')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });

  it('deve buscar uma candidatura por id', async () => {
    // Cria uma candidatura para garantir que existe
    const createRes = await request(app.getHttpServer())
      .post('/job-applications')
      .send({ candidateId, jobId })
      .expect(201);
    const id = createRes.body.id;
    const res = await request(app.getHttpServer())
      .get(`/job-applications/${id}`)
      .expect(200);
    expect(res.body.id).toBe(id);
    expect(res.body.candidate.id).toBe(candidateId);
    expect(res.body.job.id).toBe(jobId);
  });
  it('deve retornar 404 se candidatura não existir', async () => {
    await request(app.getHttpServer())
      .get('/job-applications/999999')
      .expect(404);
  });
  it('deve remover uma candidatura', async () => {
    // Cria uma candidatura para remover
    const createRes = await request(app.getHttpServer())
      .post('/job-applications')
      .send({ candidateId, jobId })
      .expect(201);
    const id = createRes.body.id;
    await request(app.getHttpServer())
      .delete(`/job-applications/${id}`)
      .expect(200);
    // Confirma que foi removido
    await request(app.getHttpServer())
      .get(`/job-applications/${id}`)
      .expect(404);
  });
});
