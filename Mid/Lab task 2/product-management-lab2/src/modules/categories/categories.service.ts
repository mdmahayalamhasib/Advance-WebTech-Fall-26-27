import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Category } from "./entities/category.entity";
import { CreateCategoryDto } from "./dto/create-category.dto";

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto) {
    if (await this.categoryRepo.findOneBy({ name: dto.name }))
      throw new ConflictException("Category name already exists");
    return this.categoryRepo.save(this.categoryRepo.create(dto));
  }

  findAll() {
    return this.categoryRepo.find({ order: { id: "ASC" } });
  }
}
