import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateAppointmentDto {
    @ApiProperty({
        description: 'Date and time of the appointment (ISO 8601)',
        example: '2026-12-01T09:30:00.000Z',
        type: String,
        format: 'date-time',
    })
    @Type(() => Date)
    @IsDate()
    date: Date;

    @ApiProperty({ description: 'UUID of the examination', format: 'uuid' })
    @IsUUID()
    examinationId: string;

    @ApiProperty({ description: 'UUID of the patient', format: 'uuid' })
    @IsUUID()
    patientId: string;

    @ApiPropertyOptional({ description: 'Optional note for the appointment', example: 'Fasting required' })
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    comment?: string;
}