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
import { CreateCategoryDTO } from './dtos/create-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(
    @Inject('CATEGORIES-MS')
    private readonly clientCategoriesMS: ClientProxy,
  ) {}

  @Get()
  findAll() {
    return this.clientCategoriesMS.send({ cmd: 'categories.findAll' }, {}).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }

  @Post()
  create(@Body() dto: CreateCategoryDTO) {
    return this.clientCategoriesMS.send({ cmd: 'categories.create' }, dto).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }
}
