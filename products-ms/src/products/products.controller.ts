import { Controller } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDTO } from './dtos/create-product.dto';
import { UpdateProductDTO } from './dtos/update-product.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @MessagePattern({ cmd: 'products.create' })
  async create(@Payload() dto: CreateProductDTO) {
    return await this.service.create(dto);
  }

  @MessagePattern({ cmd: 'products.findAll' })
  async findAll() {
    return await this.service.findAll();
  }

  @MessagePattern({ cmd: 'products.findOne' })
  async findOne(@Payload('id') id: string) {
    return await this.service.findOne(id);
  }

  @MessagePattern({ cmd: 'products.update' })
  async update(@Payload() dto: UpdateProductDTO) {
    const { id, ...updateData } = dto;
    return await this.service.update(id!, updateData);
  }

  @MessagePattern({ cmd: 'products.remove' })
  async remove(@Payload('id') id: string) {
    return await this.service.remove(id);
  }

  @MessagePattern({ cmd: 'products.disable' })
  async softDelete(@Payload('id') id: string) {
    return await this.service.softDelete(id);
  }

  @MessagePattern({ cmd: 'products.enable' })
  async active(@Payload('id') id: string) {
    return await this.service.active(id);
  }
}
