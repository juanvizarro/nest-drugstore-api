import { IsEnum, IsInt, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { ProductUnitType } from '../entities/product-unit.entity';
import { Type } from 'class-transformer';

export class CreateProductUnitDto {
  @IsInt()
  @IsNotEmpty()
  @IsPositive()
  quantity: number;

  @IsNumber({ maxDecimalPlaces: 3 })
  @IsNotEmpty()
  @IsPositive()
  @Type(() => Number)
  sale_price: number;

  @IsInt()
  @IsNotEmpty()
  product_id: number;

  @IsInt()
  @IsNotEmpty()
  id: number; // unit_id

  @IsEnum(ProductUnitType)
  type: ProductUnitType;
}
