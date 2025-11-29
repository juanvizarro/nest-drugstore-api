import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductType } from '../product-types/entities/product-type.entity';
import { Repository } from 'typeorm';
import { BadRequestException } from '@nestjs/common';

describe('ProductService', () => {
  let service: ProductsService;
  let productRepo: Repository<Product>;
  let productTypeRepo: Repository<ProductType>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(ProductType),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    productRepo = module.get<Repository<Product>>(getRepositoryToken(Product));
    productTypeRepo = module.get<Repository<ProductType>>(
      getRepositoryToken(ProductType),
    );
  });

  it('should throw BadRequestException if name is missing', async () => {
    const dto: any = { productTypeId: 1 }; // no name

    await expect(service.create(dto)).rejects.toThrow(BadRequestException);
  });
});
