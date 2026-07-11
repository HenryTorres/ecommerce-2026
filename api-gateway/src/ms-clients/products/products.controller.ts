import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  Inject,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateProductDTO } from './dtos/create-product.dto';
import { UpdateProductDTO } from './dtos/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject('PRODUCTS-MS')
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

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientProductsMS.send({ cmd: 'products.findOne' }, { id }).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }

  // Patch /products/:id
  // Actualiza un producto. El id se recibe en la ruta, y el cuerpo contiene los campos a modificar.
  // Nota: actualmente el id extraído de la ruta no se envía en la carga al microservicio.
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateProductDTO) {
    return this.clientProductsMS.send({ cmd: 'products.update' }, dto).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }

  // DELETE /products/:id
  // Elimina un producto por su identificador.
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.clientProductsMS.send({ cmd: 'products.remove' }, { id }).pipe(
      catchError((err) => {
        throw new HttpException(err.message, err.status);
      }),
    );
  }

  // PATCH /products/deactivate/:id
  // Desabilita un producto por su identificador.
  @Patch('/deactivate/:id')
  disable(@Param('id') id: string) {
    return this.clientProductsMS
      .send({ cmd: 'products.deactivate' }, { id })
      .pipe(
        catchError((err) => {
          throw new HttpException(err.message, err.status);
        }),
      );
  }

  // PATCH /products/activate/:id
  // Habilita un producto por su identificador.
  @Patch('/activate/:id')
  enable(@Param('id') id: string) {
    return this.clientProductsMS
      .send({ cmd: 'products.activate' }, { id })
      .pipe(
        catchError((err) => {
          throw new HttpException(err.message, err.status);
        }),
      );
  }
}
