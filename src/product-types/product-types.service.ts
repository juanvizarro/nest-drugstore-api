import { Injectable } from '@nestjs/common';
import { CreateProductTypeDto } from './dto/create-product-type.dto';
import { UpdateProductTypeDto } from './dto/update-product-type.dto';
import { BaseService } from 'src/common/services/base.service';
import { ProductType } from './entities/product-type.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductTypesService extends BaseService<
  ProductType,
  CreateProductTypeDto,
  UpdateProductTypeDto
> {
  constructor(
    @InjectRepository(ProductType)
    private productTypesRepository: Repository<ProductType>,
  ) {
    super(productTypesRepository);
  }
}
