import { Test, TestingModule } from '@nestjs/testing';
import { CandidateService } from '../service/candidate.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Candidate } from '../entities/candidate.entity';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { databaseConfig } from '../../../database/data-source';
import { CreateCandidateDto } from '../dto/create-candidate.dto';
import { UpdateCandidateDto } from '../dto/update-candidate.dto';

describe('CandidateService (integration)', () => {
  let service: CandidateService;
  let repository: Repository<Candidate>;
  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          ...databaseConfig,
          synchronize: false, // Usa o banco já criado, não altera estrutura
        }),
        TypeOrmModule.forFeature([Candidate]),
      ],
      providers: [CandidateService],
    }).compile();
    service = module.get<CandidateService>(CandidateService);
    repository = module.get<Repository<Candidate>>(
      getRepositoryToken(Candidate),
    );
  });
  afterEach(async () => {
    // Limpa a tabela após cada teste, mas mantém a estrutura
    await repository.query(
      'TRUNCATE TABLE candidate RESTART IDENTITY CASCADE;',
    );
  });
  afterAll(async () => {
    await repository.manager.connection.close();
  });
  it('should create a candidate', async () => {
    const dto: CreateCandidateDto = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '123456789',
      resumeUrl: 'http://example.com/resume.pdf',
    };
    const candidate = await service.create(dto);
    expect(candidate).toHaveProperty('id');
    expect(candidate.name).toBe(dto.name);
    expect(candidate.email).toBe(dto.email);
  });
  it('should find all candidates', async () => {
    await service.create({ name: 'Jane', email: 'jane@example.com' });
    await service.create({ name: 'Bob', email: 'bob@example.com' });
    const candidates = await service.findAll();
    expect(candidates.length).toBe(2);
  });
  it('should find one candidate by id', async () => {
    const created = await service.create({
      name: 'Alice',
      email: 'alice@example.com',
    });
    const found = await service.findOne(created.id);
    expect(found).toBeDefined();
    expect(found.name).toBe('Alice');
  });
  it('should update a candidate', async () => {
    const created = await service.create({
      name: 'Eve',
      email: 'eve@example.com',
    });
    const updateDto: UpdateCandidateDto = { name: 'Eve Updated' };
    const updated = await service.update(created.id, updateDto);
    expect(updated.name).toBe('Eve Updated');
  });
  it('should remove a candidate', async () => {
    const created = await service.create({
      name: 'Tom',
      email: 'tom@example.com',
    });
    await service.remove(created.id);
    await expect(service.findOne(created.id)).rejects.toThrow();
  });
});
