import { Controller, ParseIntPipe } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDTO } from './dtos/create-category.dto';
import { UpdateCategoryDTO } from './dtos/update-category.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}

  @MessagePattern({ cmd: 'categories.exists' })
  async categoryExists(@Payload('id', ParseIntPipe) id: number) {
    return await this.service.categoryExists(id);
  }

  @MessagePattern({ cmd: 'categories.create' })
  async create(@Payload() dto: CreateCategoryDTO) {
    return await this.service.create(dto);
  }

  @MessagePattern({ cmd: 'categories.findAll' })
  async findAll() {
    return await this.service.findAll();
  }

  @MessagePattern({ cmd: 'categories.findOne' })
  async findOne(@Payload('id', ParseIntPipe) id: number) {
    return await this.service.findOne(id);
  }

  @MessagePattern({ cmd: 'categories.update' })
  async update(@Payload() dto: UpdateCategoryDTO) {
    const { id, ...updateData } = dto;
    return await this.service.update(id!, updateData);
  }

  @MessagePattern({ cmd: 'categories.remove' })
  async remove(@Payload('id', ParseIntPipe) id: number) {
    return await this.service.remove(id);
  }

  @MessagePattern({ cmd: 'categories.deactivate' })
  async deactivate(@Payload('id', ParseIntPipe) id: number) {
    return await this.service.deactivate(id);
  }

  @MessagePattern({ cmd: 'categories.activate' })
  async activate(@Payload('id', ParseIntPipe) id: number) {
    return await this.service.activate(id);
  }
}
