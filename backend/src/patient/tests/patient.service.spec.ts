import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PatientService } from '../patient.service';
import { PatientRepository } from '../patient.repository';
import { PatientEntity } from '../entities/patient.entity';
import { Sex } from '../enum/sex.enum';

describe('PatientService', () => {
  let service: PatientService;
  const repository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
  const patient = {
    id: 'uuid-1',
    name: 'John Doe',
    sex: Sex.M,
    ssn: 123456789,
    birthYear: 1990,
  } as PatientEntity;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [PatientService, { provide: PatientRepository, useValue: repository }],
    }).compile();

    service = module.get<PatientService>(PatientService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns the patient when found', async () => {
    repository.findOne.mockResolvedValue(patient);
    await expect(service.findOne('uuid-1')).resolves.toBe(patient);
  });

  it('throws NotFoundException when the patient does not exist', async () => {
    repository.findOne.mockResolvedValue(null);
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.update('missing', { name: 'x' })).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.remove('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('removes an existing patient', async () => {
    repository.findOne.mockResolvedValue(patient);
    repository.remove.mockResolvedValue(patient);
    await expect(service.remove('uuid-1')).resolves.toBe(patient);
    expect(repository.remove).toHaveBeenCalledWith('uuid-1');
  });
});
