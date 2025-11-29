import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { BaseService } from 'src/common/services/base.service';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { ProductSubtype } from 'src/product-subtypes/entities/product-subtype.entity';
import { ProductUnit } from '@/product-unit/entities/product-unit.entity';

@Injectable()
export class ProductsService extends BaseService<Product, CreateProductDto, UpdateProductDto> {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,

    @InjectRepository(ProductSubtype)
    private productSubtypeRepository: Repository<ProductSubtype>,
    @InjectRepository(ProductUnit)
    private productUnitRepository: Repository<ProductUnit>,
  ) {
    super(productRepository);
  }

  protected async beforeCreate(
    data: CreateProductDto & DeepPartial<Product>,
  ): Promise<DeepPartial<Product>> {
    const { product_subtype_id, laboratory_id, provider_id, ...rest } = data;

    //subtype
    if (!product_subtype_id) throw new BadRequestException('Product subtype is required');

    const subtype = await this.productSubtypeRepository.findOneBy({
      id: product_subtype_id,
    });
    if (!subtype) {
      throw new NotFoundException('Product subtype not found');
    }

    // laboratory
    if (!laboratory_id) throw new BadRequestException('Laboratory is required');

    const laboratory = await this.productRepository.findOneBy({ id: laboratory_id });
    if (!laboratory) throw new NotFoundException('Laboratory not found');

    // provider
    if (!provider_id) throw new BadRequestException('Provider is required');

    const provider = await this.productRepository.findOneBy({ id: provider_id });
    if (!provider) throw new NotFoundException('Provider not found');

    return {
      ...rest,
      subtype,
      laboratory,
      provider,
    };
  }

  async create(data: CreateProductDto & DeepPartial<Product>) {
    const resolvedData = await this.beforeCreate(data);
    const entity = this.repository.create(resolvedData);
    const product = await this.repository.save(entity);

    const productUnits = data.units.map((unitData) => {
      return this.productUnitRepository.create({
        product: { id: product.id },
        unit: { id: unitData.id },
        quantity: unitData.quantity,
        sale_price: unitData.sale_price,
        type: unitData.type,
      });
    });

    await this.productUnitRepository.save(productUnits);

    return product;
  }
  // protected async beforeUpdate(data: UpdateProductDto & DeepPartial<Product>) {
  //   return this.beforeCreate(data);
  // }
}
