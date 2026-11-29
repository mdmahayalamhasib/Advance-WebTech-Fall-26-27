import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Category } from "../../categories/entities/category.entity";
import { Supplier } from "../../suppliers/entities/supplier.entity";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 150 })
  name: string;

  @Column({
    type: "numeric",
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string | null) =>
        value === null ? value : parseFloat(value),
    },
  })
  price: number;

  @Column({ type: "int" })
  quantity: number;

  @Column({ type: "int" })
  categoryId: number;

  @Column({ type: "int" })
  supplierId: number;

  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "category_id" })
  category: Category;

  @ManyToOne(() => Supplier, (supplier) => supplier.products, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "supplier_id" })
  supplier: Supplier;
}
