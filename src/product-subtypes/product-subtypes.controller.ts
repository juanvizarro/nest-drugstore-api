import { Controller } from '@nestjs/common';
import { ProductSubtypesService } from './product-subtypes.service';
import { CreateProductSubtypeDto } from './dto/create-product-subtype.dto';
import { UpdateProductSubtypeDto } from './dto/update-product-subtype.dto';
import { BaseController } from 'src/common/controllers/base.controller';
import { ProductSubtype } from './entities/product-subtype.entity';

@Controller('product-subtypes')
export class ProductSubtypesController extends BaseController<
  ProductSubtype,
  CreateProductSubtypeDto,
  UpdateProductSubtypeDto
> {
  constructor(private readonly productSubtypesService: ProductSubtypesService) {
    super(productSubtypesService);
  }
}
