import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envConfig } from 'src/config/env.validation';

@Module({
  controllers: [CategoriesController],
  imports: [
    ClientsModule.register([
      {
        name: 'CATEGORIES-MS',
        transport: Transport.TCP,
        options: {
          host: envConfig.CATEGORIES_MS_HOST,
          port: envConfig.CATEGORIES_MS_PORT,
        },
      },
    ]),
  ],
})
export class CategoriesModule {}
