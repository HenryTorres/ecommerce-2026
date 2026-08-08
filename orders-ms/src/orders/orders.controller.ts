import { Controller } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateOrderDTO } from './dtos/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @MessagePattern({ cmd: 'orders.create' })
  async create(@Payload() dto: CreateOrderDTO) {
    return this.service.create(dto);
  }
}
