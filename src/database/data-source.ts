// src/database/database.config.ts
import * as dotenv from 'dotenv';
import { DataSourceOptions } from 'typeorm';

import { Job } from '../modules/job/entities/job.entity';
import { Candidate } from '../modules/candidate/entities/candidate.entity';
import { JobApplication } from '../modules/job-application/entities/job-application.entity';

dotenv.config({
  path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
});
// Importe outras entities...

export const databaseConfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Job, Candidate, JobApplication],
  migrations: ['src/migrations/*.ts'],
  synchronize: true,
};
