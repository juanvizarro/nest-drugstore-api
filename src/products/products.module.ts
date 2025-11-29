import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
// import { ProductType } from 'src/product-types/entities/product-type.entity';
import { ProductSubtype } from 'src/product-subtypes/entities/product-subtype.entity';
import { Laboratory } from 'src/laboratories/entities/laboratory.entity';
import { Provider } from 'src/providers/entities/provider.entity';
import { ProductUnit } from '@/product-unit/entities/product-unit.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product,
      // ProductType,
      Laboratory,
      ProductSubtype,
      Provider,
      ProductUnit,
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
