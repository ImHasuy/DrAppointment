import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatientEntity } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientRepository {
  constructor(
    @InjectRepository(PatientEntity)
    private readonly repository: Repository<PatientEntity>,
  ) {}

  async create(createPatientDto: CreatePatientDto): Promise<PatientEntity> {
    const patient = this.repository.create(createPatientDto);
    const saved = await this.repository.save(patient);
    return (await this.findOne(saved.id)) ?? saved;
  }

  async findAll(): Promise<PatientEntity[]> {
    return await this.repository.find();
  }

  async findOne(id: string): Promise<PatientEntity | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async update(id: string, updatePatientDto: UpdatePatientDto): Promise<PatientEntity | null> {
    const patient = await this.repository.findOne({ where: { id } });
    if (!patient) {
      return null;
    }

    this.repository.merge(patient, updatePatientDto);
    await this.repository.save(patient);
    return await this.findOne(id);
  }

  async remove(id: string): Promise<PatientEntity | null> {
    const patient = await this.repository.findOne({ where: { id } });
    if (!patient) {
      return null;
    }
    // PatientEntity has no @DeleteDateColumn, so a soft delete is not possible.
    // TypeORM clears the id on the removed instance, so it is restored for the response.
    const removed = await this.repository.remove(patient);
    return { ...removed, id };
  }
}
