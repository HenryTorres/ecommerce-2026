import { Body, Controller, HttpException, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateProductDTO } from '../products/dtos/create-product.dto';
import { CreateOrderDTO } from './dtos/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject('ORDERS-MS')
    private readonly clientOrdersMS: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: CreateOrderDTO) {
    return this.clientOrdersMS.send({ cmd: 'orders.create' }, dto).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }
}
