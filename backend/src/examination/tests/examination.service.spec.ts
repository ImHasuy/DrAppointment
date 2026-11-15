import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ExaminationService } from '../examination.service';
import { ExaminationRepository } from '../examination.repository';
import { ExaminationEntity } from '../entities/examination.entity';

describe('ExaminationService', () => {
  let service: ExaminationService;
  const repository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
  const examination = { id: 'uuid-1', name: 'Blood test', durationInMin: 30 } as ExaminationEntity;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExaminationService, { provide: ExaminationRepository, useValue: repository }],
    }).compile();

    service = module.get<ExaminationService>(ExaminationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns the examination when found', async () => {
    repository.findOne.mockResolvedValue(examination);
    await expect(service.findOne('uuid-1')).resolves.toBe(examination);
  });

  it('throws NotFoundException when the examination does not exist', async () => {
    repository.findOne.mockResolvedValue(null);
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.update('missing', { name: 'x' })).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.remove('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('updates an existing examination', async () => {
    const updated = { ...examination, durationInMin: 45 } as ExaminationEntity;
    repository.findOne.mockResolvedValue(examination);
    repository.update.mockResolvedValue(updated);
    await expect(service.update('uuid-1', { durationInMin: 45 })).resolves.toBe(updated);
    expect(repository.update).toHaveBeenCalledWith('uuid-1', { durationInMin: 45 });
  });
});
