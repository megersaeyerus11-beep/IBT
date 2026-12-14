export type Area = 'BOLE' | 'KIRKOS' | 'ARADA';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface Food {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  area: Area;
  status: OrderStatus;
  items: Food[];
  total: number;
}