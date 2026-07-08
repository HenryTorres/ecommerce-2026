import { Module } from '@nestjs/common';
import { ProductsModule } from './ms-clients/products/products.module';

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
