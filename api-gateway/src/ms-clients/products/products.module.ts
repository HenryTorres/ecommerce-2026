// Imports necesarios de NestJS
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envConfig } from 'src/config/env.validation';
import { ProductsController } from './products.controller';

/**
 * ProductsModule
 * Módulo encargado de configurar la conexión con el microservicio de productos
 * Establece el cliente TCP para comunicarse con el microservicio remoto
 */
@Module({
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
  // Declara el controlador que maneja las rutas de productos
  controllers: [ProductsController],
})
export class ProductsModule {}
