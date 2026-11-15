import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PatientRepository } from './patient.repository';
import { PatientEntity } from './entities/patient.entity';

@Injectable()
export class PatientService {
  constructor(private readonly patientRepository: PatientRepository) {}

  async create(createPatientDto: CreatePatientDto): Promise<PatientEntity> {
    return await this.patientRepository.create(createPatientDto);
  }

  async findAll(): Promise<PatientEntity[]> {
    return await this.patientRepository.findAll();
  }

  async findOne(id: string): Promise<PatientEntity> {
    const patient = await this.patientRepository.findOne(id);
    if (!patient) {
      throw new NotFoundException(`Patient with ID '${id}' not found`);
    }
    return patient;
  }

  async update(id: string, updatePatientDto: UpdatePatientDto): Promise<PatientEntity> {
    await this.findOne(id);
    const updated = await this.patientRepository.update(id, updatePatientDto);
    if (!updated) {
      throw new NotFoundException(`Patient with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<PatientEntity> {
    await this.findOne(id);
    const removed = await this.patientRepository.remove(id);
    if (!removed) {
      throw new NotFoundException(`Patient with ID '${id}' not found`);
    }
    return removed;
  }
}
