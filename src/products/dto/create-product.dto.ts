import { CreateProductUnitDto } from '@/product-unit/dto/create-product-unit.dto';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsDate,
  IsPositive,
  ArrayNotEmpty,
  ValidateNested,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  presentation?: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  initial_stock?: number;

  @IsNumber()
  @IsPositive()
  purchase_price: number;

  @IsOptional()
  @IsString()
  barcode?: string;

  @IsOptional()
  @IsString()
  healt_register?: string;

  @IsOptional()
  @IsString()
  lot?: string;

  @IsOptional()
  @IsDate()
  expiration_date?: Date;

  @IsInt()
  product_subtype_id: number;

  @IsInt()
  laboratory_id: number;

  @IsInt()
  provider_id: number;

  @ValidateNested({ each: true })
  @ArrayNotEmpty()
  @Type(() => CreateProductUnitDto)
  units: CreateProductUnitDto[];
}
