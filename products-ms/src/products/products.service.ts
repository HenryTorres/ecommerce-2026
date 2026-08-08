import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDTO } from './dtos/create-product.dto';
import { UpdateProductDTO } from './dtos/update-product.dto';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject('CATEGORIES_MS') private categoriesClient: ClientProxy,
  ) {}

  async create(dto: CreateProductDTO) {
    try {
      console.log(dto);

      //1. Validamos si la categoría existe
      const exists = await firstValueFrom(
        await this.categoriesClient.send(
          { cmd: 'categories.exists' },
          { id: dto.categoryId },
        ),
      );

      console.log(exists);

      // 2. Si no existe lanzamos un error 404
      if (!exists) {
        throw new RpcException({
          status: 404,
          message: `La categoría ${dto.categoryId} no existe`,
        });
      }

      // 3. Si existe continuamos con el registro
      return await this.prisma.product.create({ data: dto });
    } catch (error: any) {
      if (error instanceof RpcException) throw error;

      if (error.code === 'P2002') {
        throw new RpcException({
          status: 409,
          message: 'El producto ya existe',
        });
      }

      throw new RpcException({
        status: 500,
        message: 'Error al intentar registrar el producto',
      });
    }
  }

  async findAll() {
    try {
      return await this.prisma.product.findMany({
        where: { isActive: true },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error al intentar mostrar los productos',
      });
    }
  }

  async findOne(id: string) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id: id },
      });

      if (!product) {
        throw new RpcException({
          status: 404,
          message: `Producto con ID ${id} no encontrado`,
        });
      }

      return product;
    } catch (error) {
      if (error instanceof RpcException) throw error;

      throw new RpcException({
        status: 500,
        message: 'Error al intentar buscar el producto - ' + error,
      });
    }
  }

  async update(id: string, dto: UpdateProductDTO) {
    await this.findOne(id);

    try {
      return await this.prisma.product.update({
        where: { id: id },
        data: dto,
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new RpcException({
          status: 409,
          message: 'El producto ya existe',
        });
      }

      throw new RpcException({
        status: 500,
        message: 'Error interno al actualizar el producto',
      });
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    try {
      return await this.prisma.product.delete({
        where: { id: id },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al eliminar el producto',
      });
    }
  }

  async deactivate(id: string) {
    await this.findOne(id);

    try {
      return await this.prisma.product.update({
        where: { id: id },
        data: { isActive: false },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al deshabilitar el producto',
      });
    }
  }

  async activate(id: string) {
    await this.findOne(id);

    try {
      return await this.prisma.product.update({
        where: { id: id },
        data: { isActive: true },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al habilitar el producto',
      });
    }
  }

  async validateIDs(ids: string[]) {
    //Quitamos los ids duplicados
    ids = [...new Set(ids)];

    //Recuperamos los productos de los ids
    const products = await this.prisma.product.findMany({
      where: {
        id: { in: ids },
        isActive: true,
      },
    });

    if (products.length !== ids.length) {
      throw new RpcException({
        status: 400,
        message: 'Hay productos que no existen!',
      });
    }

    return products;
  }
}
