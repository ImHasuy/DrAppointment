import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateExaminationDto {
  @ApiProperty({ description: 'Name of the examination', example: 'Blood test' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiProperty({ description: 'Duration of the examination in minutes', example: 30 })
  @IsInt()
  @IsPositive()
  durationInMin: number;
}
