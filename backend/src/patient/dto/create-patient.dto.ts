import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsPositive, IsString, Max, MaxLength, Min } from 'class-validator';
import { Sex } from '../enum/sex.enum';

export class CreatePatientDto {
  @ApiProperty({ description: 'Full name of the patient', example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiProperty({ description: 'Sex of the patient', enum: Sex, example: Sex.M })
  @IsEnum(Sex)
  sex: Sex;

  @ApiProperty({ description: 'Social security number of the patient', example: 123456789 })
  @IsInt()
  @IsPositive()
  ssn: number;

  @ApiProperty({ description: 'Year of birth of the patient', example: 1990 })
  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear())
  birthYear: number;
}
