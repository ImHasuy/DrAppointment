import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExaminationDto } from './dto/create-examination.dto';
import { UpdateExaminationDto } from './dto/update-examination.dto';
import { ExaminationRepository } from './examination.repository';
import { ExaminationEntity } from './entities/examination.entity';

@Injectable()
export class ExaminationService {
  constructor(private readonly examinationRepository: ExaminationRepository) {}

  async create(createExaminationDto: CreateExaminationDto): Promise<ExaminationEntity> {
    return await this.examinationRepository.create(createExaminationDto);
  }

  async findAll(): Promise<ExaminationEntity[]> {
    return await this.examinationRepository.findAll();
  }

  async findOne(id: string): Promise<ExaminationEntity> {
    const examination = await this.examinationRepository.findOne(id);
    if (!examination) {
      throw new NotFoundException(`Examination with ID '${id}' not found`);
    }
    return examination;
  }

  async update(id: string, updateExaminationDto: UpdateExaminationDto): Promise<ExaminationEntity> {
    await this.findOne(id);
    const updated = await this.examinationRepository.update(id, updateExaminationDto);
    if (!updated) {
      throw new NotFoundException(`Examination with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<ExaminationEntity> {
    await this.findOne(id);
    const removed = await this.examinationRepository.remove(id);
    if (!removed) {
      throw new NotFoundException(`Examination with ID '${id}' not found`);
    }
    return removed;
  }
}
