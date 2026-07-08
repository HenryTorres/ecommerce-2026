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
    // Registra los clientes de microservicios
    ClientsModule.register([
      {
        // Nombre del cliente para inyectarlo en controladores
        name: 'PRODUCTS-MS',
        // Especifica el transporte: TCP (protocolo de comunicación)
        transport: Transport.TCP,
        // Opciones de conexión: host y puerto del microservicio de productos
        options: {
          host: envConfig.PRODUCTS_MS_HOST,
          port: envConfig.PRODUCTS_MS_PORT,
        },
      },
    ]),
  ],
  // Declara el controlador que maneja las rutas de productos
  controllers: [ProductsController],
})
export class ProductsModule {}
