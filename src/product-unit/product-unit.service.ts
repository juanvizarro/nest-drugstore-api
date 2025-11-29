import { BaseService } from 'src/common/services/base.service';
import { ProductUnit } from './entities/product-unit.entity';
import { CreateProductUnitDto } from './dto/create-product-unit.dto';
import { UpdateProductUnitDto } from './dto/update-product-unit.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Unit } from 'src/units/entities/unit.entity';

@Injectable()
export class productUnitService extends BaseService<
  ProductUnit,
  CreateProductUnitDto,
  UpdateProductUnitDto
> {
  constructor(
    @InjectRepository(ProductUnit)
    private readonly productUnitRepository: Repository<ProductUnit>,

    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,

    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
  ) {
    super(productUnitRepository);
  }
}
