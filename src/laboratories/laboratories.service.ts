import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Laboratory } from './entities/laboratory.entity';
import { Repository } from 'typeorm';
import { BaseService } from 'src/common/services/base.service';
import { CreateLaboratoryDto } from './dto/create-laboratory.dto';
import { UpdateLaboratoryDto } from './dto/update-laboratory.dto';

@Injectable()
export class LaboratoriesService extends BaseService<
  Laboratory,
  CreateLaboratoryDto,
  UpdateLaboratoryDto
> {
  constructor(
    @InjectRepository(Laboratory)
    private laboratoriesRepository: Repository<Laboratory>,
  ) {
    super(laboratoriesRepository);
  }
}
