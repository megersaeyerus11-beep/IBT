import type { Order } from './order.types.js';

export interface OrderRepository {
  byId(id: string): Order | undefined;
  all(): Order[];
}

export class InMemoryOrderRepository implements OrderRepository {
  private readonly orders: Map<string, Order>;

  constructor(initialOrders: Order[] = []) {
    this.orders = new Map(
      initialOrders.map((order) => [order.id, order]),
    );
  }

  byId(id: string): Order | undefined {
    return this.orders.get(id);
  }

  all(): Order[] {
    return [...this.orders.values()];
  }
}

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');