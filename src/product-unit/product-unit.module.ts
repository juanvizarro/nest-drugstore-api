import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductUnit } from './entities/product-unit.entity';
import { ProductUnitController } from './product-unit.controller';
import { productUnitService } from './product-unit.service';
import { Product } from 'src/products/entities/product.entity';
import { Unit } from 'src/units/entities/unit.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductUnit, Product, Unit])],
  controllers: [ProductUnitController],
  providers: [productUnitService],
})
export class ProductUnitModule {}
