import { Controller, Get, Param,ParseIntPipe,Query,Body,Post,Patch} from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import {CreateOrderDto }from './dto/Create.order.dto.js'

@Controller('orders')
export class OrdersController {
    constructor(private readonly orders:OrdersService){}

    @Get()
    findAll(@Query('area') area:string){
        return this.orders .findAll()
    }
    @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number)
   { return this.orders.findOne(id); }
 
  @Post()
  create(@Body() dto: CreateOrderDto)
   { return this.orders.create(dto); }
 
//   @Patch(":id/status")
//   updateStatus(@Param("id", ParseIntPipe) id: number,
 
}
