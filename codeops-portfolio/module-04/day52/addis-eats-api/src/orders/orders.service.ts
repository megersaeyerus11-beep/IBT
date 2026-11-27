import { Body, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/Create.order.dto.js';


@Injectable()
export class OrdersService {
    private readonly orders=[
        {id:2,name:"abebe",area:"bole"},
        {id:3,name:"kidus",area:"koteba"}
    ]

    

findAll(){
    return this.orders
}
findOne(id:Number){
    return this.orders.find(order=>order.id===id)
}

create(@Body() dto: CreateOrderDto){
const order={id:this.orders.length+1,...dto}
return this.orders.push(order)
    }
}
