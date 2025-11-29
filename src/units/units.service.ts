import { Injectable } from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { BaseService } from 'src/common/services/base.service';
import { Unit } from './entities/unit.entity';

@Injectable()
export class UnitsService extends BaseService<
  Unit,
  CreateUnitDto,
  UpdateUnitDto
> {}
