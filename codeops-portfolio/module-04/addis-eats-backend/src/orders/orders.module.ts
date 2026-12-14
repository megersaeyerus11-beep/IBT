
import { Module } from '@nestjs/common';

import { OrdersController } from './orders.controller.js';
import { OrderService } from './order.service.js';

import {
  ORDER_REPOSITORY,
  InMemoryOrderRepository,
} from './order.repository.js';

@Module({
  controllers: [OrdersController],

  providers: [
    OrderService,
    {
      provide: ORDER_REPOSITORY,
      useFactory: () => new InMemoryOrderRepository(),
    },
  ],

  exports: [OrderService],
})
export class OrdersModule {}
