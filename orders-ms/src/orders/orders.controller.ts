import { Controller } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('products')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}
}
