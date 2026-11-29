import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PostgresDatabaseProviderModule } from "@/providers/database/postgres/provider.module";
import { AppController } from "@/src/app.controller";
import { AppService } from "@/src/app.service";
import { CategoriesModule } from "@/modules/categories/categories.module";
import { SuppliersModule } from "@/modules/suppliers/suppliers.module";
import { ProductsModule } from "@/modules/products/products.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PostgresDatabaseProviderModule,
    CategoriesModule,
    SuppliersModule,
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
