import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Supplier } from "./entities/supplier.entity";
import { CreateSupplierDto } from "./dto/create-supplier.dto";

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepo: Repository<Supplier>,
  ) {}

  async create(dto: CreateSupplierDto) {
    if (await this.supplierRepo.findOneBy({ email: dto.email }))
      throw new ConflictException("Supplier email already exists");
    return this.supplierRepo.save(this.supplierRepo.create(dto));
  }

  findAll() {
    return this.supplierRepo.find({ order: { id: "ASC" } });
  }
}
