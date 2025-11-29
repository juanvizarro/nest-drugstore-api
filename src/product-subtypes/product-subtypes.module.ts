import { Module } from '@nestjs/common';
import { ProductSubtypesService } from './product-subtypes.service';
import { ProductSubtypesController } from './product-subtypes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductSubtype } from './entities/product-subtype.entity';
import { ProductType } from 'src/product-types/entities/product-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductSubtype, ProductType])],
  controllers: [ProductSubtypesController],
  providers: [ProductSubtypesService],
})
export class ProductSubtypesModule {}
