import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDTO } from './create-product.dto';
import { IsString, IsUUID } from 'class-validator';

export class UpdateProductDTO extends PartialType(CreateProductDTO) {
  @IsUUID()
  @IsString()
  id?: string;
}
