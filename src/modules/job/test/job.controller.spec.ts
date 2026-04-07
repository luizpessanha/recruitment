import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '../../../app.module';
import { DataSource } from 'typeorm';
import { Job } from '../entities/job.entity';
import { JobApplication } from '../../job-application/entities/job-application.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';

describe('JobController', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
    dataSource = app.get(DataSource);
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
  });

  afterAll(async () => {
    await app.close();
  });

  it('must create a job', async () => {
    const jobData = {
      title: 'Desenvolvedor Backend',
      description: 'Vaga para Node.js e NestJS',
    };

    const res = await request(app.getHttpServer()).post('/jobs').send(jobData);
    expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe(jobData.title);
    expect(res.body.description).toBe(jobData.description);
  });

  it('it should return an error if the title is not filled in', async () => {
    const jobData = {
      description: 'Vaga sem título',
    };

    const response = await request(app.getHttpServer())
      .post('/jobs')
      .send(jobData)
      .expect(400);

    expect(response.body.message).toContain('The title field is required!');
  });

  it('get all jobs', async () => {
    const jobData = {
      title: 'Desenvolvedor FrontEnd',
      description: 'Vaga para Angular',
    };

    const jobData1 = {
      title: 'Desenvolvedor Flutter',
      description: 'Vaga para Angular',
    };

    const res = await request(app.getHttpServer()).post('/jobs').send(jobData);
    expect(201);
    const res1 = await request(app.getHttpServer())
      .post('/jobs')
      .send(jobData1);
    expect(201);

    const res4 = await request(app.getHttpServer()).get('/jobs');
    expect(res4.body.length).toBe(2);
    expect(res4.body[0]).toHaveProperty('id');
    expect(res4.body[0].title).toBe('Desenvolvedor FrontEnd');
  });

  it('get job by id ', async () => {
    const jobData = {
      title: 'Desenvolvedor FrontEnd',
      description: 'Vaga para Angular',
    };

    const res = await request(app.getHttpServer()).post('/jobs').send(jobData);
    expect(201);

    const id = res.body.id;

    const res4 = await request(app.getHttpServer()).get(`/jobs/${id}`);
    expect(res4.body.id).toBe(id);
    expect(res4.body.title).toBe('Desenvolvedor FrontEnd');
  });

  it('update job ', async () => {
    const jobData = {
      title: 'Desenvolvedor FrontEnd',
      description: 'Vaga para Angular',
    };

    const res = await request(app.getHttpServer()).post('/jobs').send(jobData);
    expect(201);

    const id = res.body.id;
    const jobDataUpdate = {
      title: 'Desenvolvedor Flutter',
      description: 'Vaga para Flutter',
    };

    const res4 = await request(app.getHttpServer())
      .patch(`/jobs/${id}`)
      .send(jobDataUpdate);
    expect(res4.body.id).toBe(id);
    expect(res4.body.title).toBe('Desenvolvedor Flutter');
  });

  it('delete job ', async () => {
    const jobData = {
      title: 'Desenvolvedor FrontEnd',
      description: 'Vaga para Angular',
    };

    const res = await request(app.getHttpServer()).post('/jobs').send(jobData);
    expect(201);

    const id = res.body.id;

    const res4 = await request(app.getHttpServer()).delete(`/jobs/${id}`);
    expect(res4.status).toBe(200);

    const res5 = await request(app.getHttpServer()).get(`/jobs/${id}`);
    expect(res5.status).toBe(404);
  });
});
