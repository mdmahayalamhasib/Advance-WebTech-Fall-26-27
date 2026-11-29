import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as argon2 from "argon2";
import { User } from "./entities/user.entity";
import { CreateUserDto } from "./dto/user.dto";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  async registerUser(dto: CreateUserDto) {
    const existing = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException("Email is already registered");
    }

    const user = this.userRepository.create({
      ...dto,
      password: await argon2.hash(dto.password),
    });
    const saved = await this.userRepository.save(user);

    // The password is intentionally left out of the response.
    return {
      message: "User registered successfully",
      user: {
        fullName: saved.fullName,
        email: saved.email,
        age: saved.age,
        accountType: saved.accountType,
      },
    };
  }
}
