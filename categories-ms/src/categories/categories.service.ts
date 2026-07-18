import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';
import { CreateCategoryDTO } from './dtos/create-category.dto';
import { UpdateCategoryDTO } from './dtos/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async categoryExists(id: number) {
    try {
      const category = await this.prisma.category.findUnique({
        where: { id: id },
      });

      return !!category; // true si existe o false si no existe la categoría
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al habilitar la categoría',
      });
    }
  }

  async create(dto: CreateCategoryDTO) {
    try {
      return await this.prisma.category.create({ data: dto });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new RpcException({
          status: 409,
          message: 'La categoría ya existe',
        });
      }

      throw new RpcException({
        status: 500,
        message: 'Error al intentar registrar la categoría',
      });
    }
  }

  async findAll() {
    try {
      return await this.prisma.category.findMany({
        where: { isActive: true },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error al intentar mostrar las categorías',
      });
    }
  }

  async findOne(id: number) {
    try {
      const product = await this.prisma.category.findUnique({
        where: { id: id },
      });

      if (!product) {
        throw new RpcException({
          status: 404,
          message: `Categoría con ID ${id} no encontrado`,
        });
      }

      return product;
    } catch (error) {
      if (error instanceof RpcException) throw error;

      throw new RpcException({
        status: 500,
        message: 'Error al intentar buscar la categoría - ' + error,
      });
    }
  }

  async update(id: number, dto: UpdateCategoryDTO) {
    await this.findOne(id);

    try {
      return await this.prisma.category.update({
        where: { id: id },
        data: dto,
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new RpcException({
          status: 409,
          message: 'La categoría ya existe',
        });
      }

      throw new RpcException({
        status: 500,
        message: 'Error interno al actualizar la categoría',
      });
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.category.delete({
        where: { id: id },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al eliminar la categoría',
      });
    }
  }

  async deactivate(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.category.update({
        where: { id: id },
        data: { isActive: false },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al deshabilitar la categoría',
      });
    }
  }

  async activate(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.category.update({
        where: { id: id },
        data: { isActive: true },
      });
    } catch (error) {
      throw new RpcException({
        status: 500,
        message: 'Error interno al habilitar la categoría',
      });
    }
  }
}
