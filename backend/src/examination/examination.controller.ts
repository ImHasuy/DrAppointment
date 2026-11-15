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
import { ExaminationService } from './examination.service';
import { CreateExaminationDto } from './dto/create-examination.dto';
import { UpdateExaminationDto } from './dto/update-examination.dto';
import { ExaminationEntity } from './entities/examination.entity';
import {HasRoles, JwtAuthGuard, Role, RolesGuard} from "../auth";


@Controller({
  version: '1',
  path: 'examination',
})
@HasRoles(Role.ADMIN)
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiTags('examination')
export class ExaminationController {
  constructor(private readonly examinationService: ExaminationService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new examination' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The examination has been successfully created.',
    type: ExaminationEntity,
  })
  async create(@Body() createExaminationDto: CreateExaminationDto): Promise<ExaminationEntity> {
    return await this.examinationService.create(createExaminationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all examinations' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all examinations.',
    type: [ExaminationEntity],
  })
  async findAll(): Promise<ExaminationEntity[]> {
    return await this.examinationService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve an examination by ID' })
  @ApiParam({ name: 'id', description: 'Examination UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The examination has been found.',
    type: ExaminationEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Examination not found.',
  })
  async findOne(@Param('id') id: string): Promise<ExaminationEntity> {
    return await this.examinationService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an examination by ID' })
  @ApiParam({ name: 'id', description: 'Examination UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The examination has been successfully updated.',
    type: ExaminationEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Examination not found.',
  })
  async update(
    @Param('id') id: string,
    @Body() updateExaminationDto: UpdateExaminationDto,
  ): Promise<ExaminationEntity> {
    return await this.examinationService.update(id, updateExaminationDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an examination by ID' })
  @ApiParam({ name: 'id', description: 'Examination UUID', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The examination has been successfully deleted.',
    type: ExaminationEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Examination not found.',
  })
  async remove(@Param('id') id: string): Promise<ExaminationEntity> {
    return await this.examinationService.remove(id);
  }
}
