import { Controller } from '@nestjs/common';
import { UnitsService } from './units.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { BaseController } from 'src/common/controllers/base.controller';
import { Unit } from './entities/unit.entity';

@Controller('units')
export class UnitsController extends BaseController<
  Unit,
  CreateUnitDto,
  UpdateUnitDto
> {
  constructor(private readonly unitsService: UnitsService) {
    super(unitsService);
  }
}
