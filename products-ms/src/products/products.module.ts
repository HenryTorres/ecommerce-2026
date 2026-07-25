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
        transport: Transport.NATS,
        options: {
          server: envConfig.NATS_SERVERS,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
