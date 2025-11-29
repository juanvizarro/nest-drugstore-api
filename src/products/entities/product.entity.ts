import { IsNotEmpty, IsString } from 'class-validator';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entity';
// import { ProductType } from 'src/product-types/entities/product-type.entity';
import { Laboratory } from 'src/laboratories/entities/laboratory.entity';
import { ProductSubtype } from 'src/product-subtypes/entities/product-subtype.entity';
import { Provider } from 'src/providers/entities/provider.entity';
import { ProductUnit } from 'src/product-unit/entities/product-unit.entity';

@Entity()
export class Product extends BaseEntity {
  @Column()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Column({ default: '', type: 'varchar' })
  @IsString()
  presentation: string;

  @Column({ nullable: true, type: 'int' })
  initial_stock: number | null;

  @Column({ type: 'decimal', precision: 8, scale: 3 })
  @IsNotEmpty()
  purchase_price: number;

  @Column({ nullable: true, type: 'varchar' })
  barcode: string | null;

  @Column({ nullable: true, type: 'varchar' })
  healt_register: string | null;

  @Column({ nullable: true, type: 'varchar' })
  lot: string | null;

  @Column({ nullable: true, type: 'date' })
  expiration_date: Date | null;

  @Column()
  product_subtype_id: number;

  @ManyToOne(() => ProductSubtype, (subtype) => subtype.products, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'product_subtype_id' })
  subtype: ProductSubtype;

  @Column({ nullable: true })
  laboratory_id: number;

  @ManyToOne(() => Laboratory, (laboratory) => laboratory.products, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'laboratory_id' })
  laboratory: Laboratory;

  @Column({ nullable: true })
  provider_id: number;

  @ManyToOne(() => Provider, (provider) => provider.products, { eager: true })
  @JoinColumn({ name: 'provider_id' })
  provider: Provider;

  @OneToMany(() => ProductUnit, (productUnit) => productUnit.product)
  productUnits: ProductUnit[];
}
