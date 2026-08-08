import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { CreateOrderDTO } from './dtos/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject('PRODUCTS-MS') private productsClient: ClientProxy,
  ) {}

  async create(dto: CreateOrderDTO) {
    // Recolectamos los IDs de los productos enviados al pedido
    const ids: string[] = dto.items.map((e) => e.productId);

    // Consultamos a product-ms que valide y devuelva los productos del pedido
    const products = await firstValueFrom(
      this.productsClient.send({ cmd: 'products.validateIDs' }, ids).pipe(
        catchError((err) => {
          throw new RpcException({
            status: 400,
            message: 'Error al validar los productos',
          });
        }),
      ),
    );

    // Calculamos el monto total a partir de las cantidades y precios reales
    const totalAmount = dto.items.reduce((acc, item) => {
      const p = products.find((product) => product.id === item.productId);
      return acc + p.price * item.quantity;
    }, 0);

    // Calculamos la cantidad de articulos del pedido
    const totalItems = dto.items.reduce((acc, item) => {
      return acc + item.quantity;
    }, 0);

    // Creamos el pedido y sus items
    const order = await this.prisma.order.create({
      data: {
        totalAmount: totalAmount,
        totalItems: totalItems,
        orderItems: {
          createMany: {
            data: dto.items.map((item) => ({
              productId: item.productId,
              price: products.find((p) => p.id === item.productId).price,
              quantity: item.quantity,
            })),
          },
        },
      },
      include: {
        orderItems: {
          select: {
            price: true,
            quantity: true,
            productId: true,
          },
        },
      },
    });

    return order;
  }
}
