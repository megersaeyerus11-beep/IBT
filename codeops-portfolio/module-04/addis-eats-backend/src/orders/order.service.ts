
import { Inject, Injectable } from '@nestjs/common';
import type { Area, Order } from './order.types.js';
import { OrderNotFoundError } from './order.errors.js';
import {
  ORDER_REPOSITORY,
  type OrderRepository,
} from './order.repository.js';

@Injectable()
export class OrderService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly repository: OrderRepository,
  ) {}

  find(id: string): Order {
    const order = this.repository.byId(id);

    if (!order) {
      throw new OrderNotFoundError(id);
    }

    return order;
  }

  findAll(): Order[] {
    return this.repository.all();
  }

  feesByArea(): Record<Area, number> {
    return {
      BOLE: 30,
      KIRKOS: 40,
      ARADA: 35,
    };
  }

  summarise<K extends keyof Order>(key: K): Order[K][] {
    return this.repository.all().map((order) => order[key]);
  }
}
