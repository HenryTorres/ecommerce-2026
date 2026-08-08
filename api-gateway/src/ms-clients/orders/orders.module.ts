// Imports necesarios de NestJS
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envConfig } from 'src/config/env.validation';
import { OrdersController } from './orders.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'ORDERS-MS',
        transport: Transport.NATS,
        options: {
          servers: envConfig.NATS_SERVERS,
        },
      },
    ]),
  ],
  // Declara el controlador que maneja las rutas de productos
  controllers: [OrdersController],
})
export class OrdersModule {}
