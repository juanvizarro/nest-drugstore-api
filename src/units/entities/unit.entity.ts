import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';
import { BaseEntity } from 'src/common/entities/base.entity';
import { ProductUnit } from 'src/product-unit/entities/product-unit.entity';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity()
export class Unit extends BaseEntity {
  @Column()
  @IsString()
  code: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Column({ default: false })
  @IsBoolean()
  is_multiple: boolean;

  @OneToMany(() => ProductUnit, (productUnit) => productUnit.unit)
  productUnits: ProductUnit[];
}
