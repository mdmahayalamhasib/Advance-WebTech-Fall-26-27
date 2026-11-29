import { Body, Controller, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/user.dto";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Validation is done by CreateUserDto + the global ValidationPipe (main.ts)
  @Post("register")
  async registerUser(@Body() dto: CreateUserDto) {
    return await this.userService.registerUser(dto);
  }
}
