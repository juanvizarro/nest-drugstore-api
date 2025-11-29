import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateProductSubtypeDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  product_type_id: number;
}
