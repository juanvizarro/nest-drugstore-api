import { Module } from '@nestjs/common';
import { UnitsService } from './units.service';
import { UnitsController } from './units.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unit } from './entities/unit.entity';
import { ProductUnit } from 'src/product-unit/entities/product-unit.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Unit, ProductUnit])],
  controllers: [UnitsController],
  providers: [UnitsService],
})
export class UnitsModule {}
