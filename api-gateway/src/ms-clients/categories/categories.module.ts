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
        transport: Transport.NATS,
        options: {
          servers: envConfig.NATS_SERVERS,
        },
      },
    ]),
  ],
})
export class CategoriesModule {}
