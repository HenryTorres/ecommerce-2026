import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateProductDTO } from './dtos/create-product.dto';

@Controller('products')
export class ProductsMsController {
  constructor(
    @Inject('PRODUCTS-MS-CLIENT')
    private readonly clientProductsMS: ClientProxy,
  ) {}

  @Get()
  findAll() {
    return this.clientProductsMS.send({ cmd: 'products.findAll' }, {}).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }

  @Post()
  create(@Body() dto: CreateProductDTO) {
    return this.clientProductsMS.send({ cmd: 'products.create' }, dto).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }
}
