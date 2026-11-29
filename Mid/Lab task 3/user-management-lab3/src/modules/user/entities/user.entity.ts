import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  fullName!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  // Stored as an argon2 hash, never the plain password
  @Column({ type: "varchar" })
  password!: string;

  @Column({ type: "int" })
  age!: number;

  @Column({ type: "varchar" })
  phone!: string;

  @Column({ type: "varchar" })
  accountType!: string;

  @Column({ type: "varchar", nullable: true })
  address?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
