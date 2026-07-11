import { Module } from '@nestjs/common';
import { ProductsModule } from './ms-clients/products/products.module';
import { CategoriesModule } from './ms-clients/categories/categories.module';

@Module({
  imports: [ProductsModule, CategoriesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
