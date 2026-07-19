import crypto from 'node:crypto';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderLine {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  lines: OrderLine[];
  subtotal: number;
  status: OrderStatus;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    zip: string;
  };
  createdAt: string;
  updatedAt: string;
}

const orders: Order[] = [];

export function listAllOrders(): Order[] {
  return [...orders].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function listOrdersForUser(userId: string): Order[] {
  return listAllOrders().filter((order) => order.userId === userId);
}

export function findOrderById(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}

export function createOrder(data: Omit<Order, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Order {
  const now = new Date().toISOString();
  const order: Order = {
    id: crypto.randomUUID(),
    status: 'pending',
    createdAt: now,
    updatedAt: now,
    ...data
  };
  orders.push(order);
  return order;
}

export function updateOrderStatus(id: string, status: OrderStatus): Order | undefined {
  const order = findOrderById(id);
  if (!order) return undefined;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  return order;
}
