import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { OrderStatus, OrderStatuslist } from '../enums/order.enum';

export class UpdateStatusOrderDTO {
  @IsUUID()
  id!: string;

  @IsOptional()
  @IsEnum(OrderStatuslist, {
    message:
      'Valores válidos para este campo son PENDING, DELIVERED y CANCELLED',
  })
  status!: OrderStatus;
}
