import { IsString } from 'class-validator';
import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entity';
import { Product } from 'src/products/entities/product.entity';

@Entity()
export class Laboratory extends BaseEntity {
  @Column()
  @IsString()
  name: string;

  @OneToMany(() => Product, (product) => product.laboratory)
  products: Product[];
}
