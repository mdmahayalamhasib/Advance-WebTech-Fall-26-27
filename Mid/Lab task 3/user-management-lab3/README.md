# Lab Task 3 – User Registration API (Validation + Database)

Built on the course boilerplate (`user-management`): **NestJS + class-validator + ValidationPipe + TypeORM (PostgreSQL)**.

| Field | Value |
| ----- | ----- |
| SL | _your SL_ |
| Name | _your name_ |
| ID | _your student ID_ |
| Section | _your section_ |

## Prerequisites
- Node.js 22+
- PostgreSQL
- **pnpm 10 or newer** (the project has a `pnpm-workspace.yaml`; pnpm 9 fails with "packages field missing")

Redis is **not** needed for this lab.

## Setup

```bash
npx pnpm@10 install
```

Create the database:
```bash
psql -U postgres -c "CREATE DATABASE user_management_lab3;"
```

Create `.env` from the example and set your Postgres password:
```bash
cp .env.example .env        # Windows: copy .env.example .env
# edit .env -> DB_PASSWORD=your_real_password
```
Keep the other values. The mailer/JWT keys are dummy values required by the boilerplate's env validation.

Run the migration (creates the `users` table) and start the server:
```bash
npx pnpm@10 run migration:run
npx pnpm@10 start:dev          # http://localhost:3000
```

Check the table:
```bash
psql -U postgres -d user_management_lab3 -c "\d users"
```

## Where the work is

| Requirement | File |
| ----------- | ---- |
| `CreateUserDto` + class-validator decorators | `src/modules/user/dto/user.dto.ts` |
| Global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`) | `src/main.ts` |
| `POST /users/register` | `src/modules/user/user.controller.ts` |
| Saves the user, hashes password, builds response (no password) | `src/modules/user/user.service.ts` |
| `User` entity | `src/modules/user/entities/user.entity.ts` |
| Migration (creates `users`) | `src/database/migrations/1793600000000-create-user-table.ts` |

No manual `if/else` validation is used; validation is done by the DTO decorators and the `ValidationPipe`.

## Validation rules

| Field | Rule |
| ----- | ---- |
| fullName | required string, min 3 characters |
| email | required, valid email |
| password | min 8 chars with uppercase, lowercase, number and special character |
| age | integer from 18 to 60 |
| phone | exactly 11 digits starting with `01` |
| accountType | `"student"` or `"teacher"` |
| address | optional; if given, min 10 characters |

Unknown properties (for example `isAdmin`) are rejected with `400`. The password is stored as an argon2 hash and is never returned.
Emails are unique: registering the same email twice returns `409 Conflict`, so use a new email when repeating test 1.

## Postman tests

Import `postman/Lab3.postman_collection.json`. Base URL: `http://localhost:3000`.

| # | Test | Expected |
| - | ---- | -------- |
| 1 | All fields valid | 201 Created |
| 2 | Invalid email | 400 Bad Request |
| 3 | Weak password | 400 Bad Request |
| 4 | Age below 18 | 400 Bad Request |
| 5 | Extra `isAdmin` property | 400 Bad Request |

Save screenshots in `screenshots/` (`01-valid.png` … `05-unexpected-property.png`).

Valid body:
```json
{
  "fullName": "Rahim Ahmed",
  "email": "rahim@gmail.com",
  "password": "Rahim@123",
  "age": 22,
  "phone": "01712345678",
  "accountType": "student",
  "address": "Dhaka, Bangladesh"
}
```

## Changes made to the provided project
- `src/modules/test/` removed: it did not compile (stray `@` in `test.dto.ts`) and is unrelated to this lab.
- `src/modules/user/`: the old CRUD code was replaced with the registration feature, and a new entity + migration were added.
- `src/app.module.ts`: Bull/Redis and the duplicate `ConfigModule` were removed (not needed here).
- `src/main.ts`: added the global `ValidationPipe`; the port falls back to 3000.
- `.env.example` added (the original project did not include one).
