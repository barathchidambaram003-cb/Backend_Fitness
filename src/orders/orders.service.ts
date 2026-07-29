import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Order, OrderItem, OrderStatus } from './order.interface';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];

  constructor(private readonly productsService: ProductsService) {}

  create(userId: string, dto: CreateOrderDto): Order {
    if (!dto.items?.length) {
      throw new BadRequestException('Order has no items');
    }

    const items: OrderItem[] = dto.items.map((line) => {
      const product = this.productsService.findOne(line.productId); // throws if missing
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: line.quantity,
      };
    });

    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order: Order = {
      id: randomUUID(),
      userId,
      items,
      total,
      status: 'pending',
      shippingAddress: dto.shippingAddress,
      createdAt: new Date(),
    };
    this.orders.push(order);
    return order;
  }

  findByUser(userId: string): Order[] {
    return this.orders.filter((o) => o.userId === userId);
  }

  findAll(): Order[] {
    return this.orders;
  }

  updateStatus(id: string, status: OrderStatus): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException('Order not found');
    order.status = status;
    return order;
  }
}