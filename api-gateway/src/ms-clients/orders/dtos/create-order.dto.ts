import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { OrderItemDTO } from './item-order.dto';
import { Type } from 'class-transformer';

export class CreateOrderDTO {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDTO)
  items!: OrderItemDTO[];
}
