import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envConfig } from 'src/config/env.validation';

@Module({
  providers: [OrdersService],
  controllers: [OrdersController],
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCTS-MS',
        transport: Transport.NATS,
        options: {
          servers: envConfig.NATS_SERVERS,
        },
      },
    ]),
  ],
})
export class OrdersModule {}
