import { IsString } from 'class-validator';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entity';
import { ProductType } from 'src/product-types/entities/product-type.entity';
import { Product } from 'src/products/entities/product.entity';

@Entity()
export class ProductSubtype extends BaseEntity {
  @Column()
  @IsString()
  name: string;

  @ManyToOne(() => ProductType, (type) => type.subtypes, {
    eager: true,
    nullable: false,
  })
  productType: ProductType;

  @OneToMany(() => Product, (product) => product.subtype)
  products: Product[];
}
