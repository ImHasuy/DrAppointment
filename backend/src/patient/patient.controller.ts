import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus, UseGuards,
} from '@nestjs/common';
import {ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth} from '@nestjs/swagger';
import { PatientService } from './patient.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PatientEntity } from './entities/patient.entity';
import {HasRoles, JwtAuthGuard, Role, RolesGuard} from "../auth";
//import {HasRoles, JwtAuthGuard, Role, RolesGuard} from "../auth";

@Controller({
  version: '1',
  path: 'patient',
})
@HasRoles(Role.ADMIN)
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiTags('patient')
@ApiBearerAuth()
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new patient' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The patient has been successfully created.',
    type: PatientEntity,
  })
  async create(@Body() createPatientDto: CreatePatientDto): Promise<PatientEntity> {
    return await this.patientService.create(createPatientDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all patients' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all patients.',
    type: [PatientEntity],
  })
  async findAll(): Promise<PatientEntity[]> {
    return await this.patientService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a patient by ID' })
  @ApiParam({ name: 'id', description: 'Patient UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The patient has been found.',
    type: PatientEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Patient not found.',
  })
  async findOne(@Param('id') id: string): Promise<PatientEntity> {
    return await this.patientService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a patient by ID' })
  @ApiParam({ name: 'id', description: 'Patient UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The patient has been successfully updated.',
    type: PatientEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Patient not found.',
  })
  async update(
    @Param('id') id: string,
    @Body() updatePatientDto: UpdatePatientDto,
  ): Promise<PatientEntity> {
    return await this.patientService.update(id, updatePatientDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a patient by ID' })
  @ApiParam({ name: 'id', description: 'Patient UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The patient has been successfully deleted.',
    type: PatientEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Patient not found.',
  })
  async remove(@Param('id') id: string): Promise<PatientEntity> {
    return await this.patientService.remove(id);
  }
}
