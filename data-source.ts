// data-source.ts
import { DataSource } from 'typeorm';
import { databaseConfig } from './src/database/data-source';

export default new DataSource(databaseConfig);