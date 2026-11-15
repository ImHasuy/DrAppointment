import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExaminationService } from './examination.service';
import { ExaminationController } from './examination.controller';
import { ExaminationEntity } from './entities/examination.entity';
import { ExaminationRepository } from './examination.repository';

@Module({
  imports: [TypeOrmModule.forFeature([ExaminationEntity])],
  controllers: [ExaminationController],
  providers: [ExaminationService, ExaminationRepository],
  exports: [ExaminationService],
})
export class ExaminationModule {}
