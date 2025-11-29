import { BaseEntity } from 'src/common/entities/base.entity';
import { Product } from 'src/products/entities/product.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

export enum ProductUnitType {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  THIRD = 'third',
}

@Entity()
export class ProductUnit extends BaseEntity {
  @Column({ type: 'enum', enum: ProductUnitType })
  type: ProductUnitType;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'decimal', precision: 8, scale: 3 })
  sale_price: number;

  @ManyToOne(() => Product, (product) => product.productUnits, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => Unit, (unit) => unit.productUnits, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;
}
