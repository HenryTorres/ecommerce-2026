import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envConfig } from 'src/config/env.validation';

@Module({
  providers: [ProductsService],
  controllers: [ProductsController],
  imports: [
    ClientsModule.register([
      {
        name: 'CATEGORIES_MS',
        transport: Transport.TCP,
        options: {
          host: envConfig.CATEGORIES_MS_HOST,
          port: envConfig.CATEGORIES_MS_PORT,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
