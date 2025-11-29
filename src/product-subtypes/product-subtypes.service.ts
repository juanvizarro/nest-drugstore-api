import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProductSubtypeDto } from './dto/create-product-subtype.dto';
import { UpdateProductSubtypeDto } from './dto/update-product-subtype.dto';
import { BaseService } from 'src/common/services/base.service';
import { ProductSubtype } from './entities/product-subtype.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { ProductType } from 'src/product-types/entities/product-type.entity';

@Injectable()
export class ProductSubtypesService extends BaseService<
  ProductSubtype,
  CreateProductSubtypeDto,
  UpdateProductSubtypeDto
> {
  constructor(
    @InjectRepository(ProductSubtype)
    private productSubtypesRepository: Repository<ProductSubtype>,

    @InjectRepository(ProductType)
    private productTypesRepository: Repository<ProductType>,
  ) {
    super(productSubtypesRepository);
  }

  protected async beforeCreate(
    data: CreateProductSubtypeDto & DeepPartial<ProductSubtype>,
  ): Promise<any> {
    const { product_type_id, ...rest } = data;
    if (!product_type_id) throw new BadRequestException('Product type is required');

    const type = await this.productTypesRepository.findOneBy({
      id: product_type_id,
    });
    if (!type) throw new BadRequestException('Product type not found');

    return {
      ...rest,
      productType: type,
    };
  }
}
