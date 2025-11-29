import { Controller } from '@nestjs/common';
import { ProductTypesService } from './product-types.service';
import { CreateProductTypeDto } from './dto/create-product-type.dto';
import { UpdateProductTypeDto } from './dto/update-product-type.dto';
import { BaseController } from 'src/common/controllers/base.controller';
import { ProductType } from './entities/product-type.entity';

@Controller('product-types')
export class ProductTypesController extends BaseController<
  ProductType,
  CreateProductTypeDto,
  UpdateProductTypeDto
> {
  constructor(private readonly productTypesService: ProductTypesService) {
    super(productTypesService);
  }
}
