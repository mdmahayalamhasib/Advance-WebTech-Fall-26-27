import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "./entities/product.entity";
import { Category } from "@/modules/categories/entities/category.entity";
import { Supplier } from "@/modules/suppliers/entities/supplier.entity";
import { CreateProductDto } from "./dto/create-product.dto";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
    @InjectRepository(Supplier)
    private readonly supplierRepo: Repository<Supplier>,
  ) {}

  async create(dto: CreateProductDto) {
    if (!(await this.categoryRepo.findOneBy({ id: dto.categoryId })))
      throw new NotFoundException(`Category ${dto.categoryId} not found`);
    if (!(await this.supplierRepo.findOneBy({ id: dto.supplierId })))
      throw new NotFoundException(`Supplier ${dto.supplierId} not found`);

    const saved = await this.productRepo.save(this.productRepo.create(dto));
    return this.productRepo.findOneOrFail({
      where: { id: saved.id },
      relations: { category: true, supplier: true },
    });
  }

  findAll() {
    return this.productRepo.find({
      relations: { category: true, supplier: true },
      order: { id: "ASC" },
    });
  }
}
