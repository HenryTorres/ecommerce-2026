import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envConfig } from './config/env.validation';
import { RpcCustomExceptionFilter } from './common/exceptions/rpc-custom-exception/rpc-custom-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(new RpcCustomExceptionFilter());

  await app.listen(envConfig.PORT, envConfig.HOST);
  Logger.log(
    `API-Gateway ejecutándose en: http://${envConfig.HOST}:${envConfig.PORT}`,
    'API-Gateway',
  );
}
bootstrap();
