import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExaminationEntity } from './entities/examination.entity';
import { CreateExaminationDto } from './dto/create-examination.dto';
import { UpdateExaminationDto } from './dto/update-examination.dto';

@Injectable()
export class ExaminationRepository {
  constructor(
    @InjectRepository(ExaminationEntity)
    private readonly repository: Repository<ExaminationEntity>,
  ) {}

  async create(createExaminationDto: CreateExaminationDto): Promise<ExaminationEntity> {
    const examination = this.repository.create(createExaminationDto);
    const saved = await this.repository.save(examination);
    return (await this.findOne(saved.id)) ?? saved;
  }

  async findAll(): Promise<ExaminationEntity[]> {
    return await this.repository.find();
  }

  async findOne(id: string): Promise<ExaminationEntity | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async update(id: string, updateExaminationDto: UpdateExaminationDto): Promise<ExaminationEntity | null> {
    const examination = await this.repository.findOne({ where: { id } });
    if (!examination) {
      return null;
    }

    this.repository.merge(examination, updateExaminationDto);
    await this.repository.save(examination);
    return await this.findOne(id);
  }

  async remove(id: string): Promise<ExaminationEntity | null> {
    const examination = await this.repository.findOne({ where: { id } });
    if (!examination) {
      return null;
    }
    return await this.repository.softRemove(examination);
  }
}
