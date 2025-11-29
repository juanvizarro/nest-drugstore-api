import { IsString } from 'class-validator';
import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entity';
// import { Product } from 'src/products/entities/product.entity';
import { ProductSubtype } from 'src/product-subtypes/entities/product-subtype.entity';

@Entity('product_types')
export class ProductType extends BaseEntity {
  @Column()
  @IsString()
  name: string;

  // @OneToMany(() => Product, (product) => product.productType)
  // products: Product[];

  @OneToMany(() => ProductSubtype, (subtype) => subtype.productType, {
    cascade: true,
  })
  subtypes: ProductSubtype[];
}
