
import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';

import { OrderService } from './order.service.js';
import { OrderNotFoundError } from './order.errors.js';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly orderService: OrderService,
  ) {}

  @Get()
  findAll() {
    return this.orderService.findAll();
  }

  @Get('fees')
  feesByArea() {
    return this.orderService.feesByArea();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    try {
      return this.orderService.find(id);
    } catch (error: unknown) {
      if (error instanceof OrderNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
