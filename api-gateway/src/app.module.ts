import { Module } from '@nestjs/common';
import { ProductsModule } from './ms-clients/products/products.module';
import { CategoriesModule } from './ms-clients/categories/categories.module';
import { OrdersModule } from './ms-clients/orders/orders.module';

@Module({
  imports: [ProductsModule, CategoriesModule, OrdersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
