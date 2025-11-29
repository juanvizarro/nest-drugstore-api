import { Controller, Body } from '@nestjs/common';
import { LaboratoriesService } from './laboratories.service';
import { CreateLaboratoryDto } from './dto/create-laboratory.dto';
import { UpdateLaboratoryDto } from './dto/update-laboratory.dto';
import { BaseController } from 'src/common/controllers/base.controller';
import { Laboratory } from './entities/laboratory.entity';

@Controller('laboratories')
export class LaboratoriesController extends BaseController<
  Laboratory,
  CreateLaboratoryDto,
  UpdateLaboratoryDto
> {
  constructor(private readonly laboratoriesService: LaboratoriesService) {
    super(laboratoriesService);
  }
}
