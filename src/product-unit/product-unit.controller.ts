import { BaseController } from 'src/common/controllers/base.controller';
import { ProductUnit } from './entities/product-unit.entity';
import { CreateProductUnitDto } from './dto/create-product-unit.dto';
import { UpdateProductUnitDto } from './dto/update-product-unit.dto';
import { productUnitService } from './product-unit.service';
import { Controller } from '@nestjs/common';

@Controller('product-unit')
export class ProductUnitController extends BaseController<
  ProductUnit,
  CreateProductUnitDto,
  UpdateProductUnitDto
> {
  constructor(private readonly productUnitService: productUnitService) {
    super(productUnitService);
  }
}
