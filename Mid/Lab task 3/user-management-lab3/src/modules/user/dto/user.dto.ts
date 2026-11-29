import { Type } from "class-transformer";
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from "class-validator";

export const ACCOUNT_TYPES = ["student", "teacher"] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: "fullName is required" })
  @MinLength(3, { message: "fullName must be at least 3 characters long" })
  fullName!: string;

  @IsNotEmpty({ message: "email is required" })
  @IsEmail({}, { message: "email must be a valid email address" })
  email!: string;

  @IsString()
  @MinLength(8, { message: "password must be at least 8 characters long" })
  @Matches(/[A-Z]/, {
    message: "password must contain at least one uppercase letter",
  })
  @Matches(/[a-z]/, {
    message: "password must contain at least one lowercase letter",
  })
  @Matches(/\d/, { message: "password must contain at least one number" })
  @Matches(/[^A-Za-z0-9]/, {
    message: "password must contain at least one special character",
  })
  password!: string;

  @Type(() => Number)
  @IsInt({ message: "age must be an integer" })
  @Min(18, { message: "age must not be less than 18" })
  @Max(60, { message: "age must not be greater than 60" })
  age!: number;

  @IsString()
  @Matches(/^01\d{9}$/, {
    message: "phone must be exactly 11 digits and start with 01",
  })
  phone!: string;

  @IsIn(ACCOUNT_TYPES, {
    message: 'accountType must be either "student" or "teacher"',
  })
  accountType!: AccountType;

  @IsOptional()
  @IsString()
  @MinLength(10, { message: "address must be at least 10 characters long" })
  address?: string;
}
