import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUserTable1793600000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "users",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "gen_random_uuid()",
          },
          { name: "full_name", type: "varchar", isNullable: false },
          { name: "email", type: "varchar", isNullable: false, isUnique: true },
          { name: "password", type: "varchar", isNullable: false },
          { name: "age", type: "int", isNullable: false },
          { name: "phone", type: "varchar", isNullable: false },
          { name: "account_type", type: "varchar", isNullable: false },
          { name: "address", type: "varchar", isNullable: true },
          {
            name: "created_at",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP(6)",
          },
          {
            name: "updated_at",
            type: "timestamp",
            default: "CURRENT_TIMESTAMP(6)",
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("users");
  }
}
