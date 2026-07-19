import { AppError } from '../../utils/AppError.js';
import { findProductById } from '../products/products.repository.js';
import {
  createOrder,
  findOrderById,
  listAllOrders,
  listOrdersForUser,
  updateOrderStatus,
  type Order,
  type OrderStatus
} from './orders.repository.js';

interface CreateOrderInput {
  userId: string;
  lines: Array<{ productId: string; quantity: number }>;
  shippingAddress: Order['shippingAddress'];
}

export function placeOrder(input: CreateOrderInput): Order {
  const lines = input.lines.map(({ productId, quantity }) => {
    const product = findProductById(productId);
    if (!product) throw AppError.badRequest(`Product ${productId} does not exist.`);
    if (product.stock < quantity) {
      throw AppError.badRequest(`Not enough stock for "${product.name}". Only ${product.stock} left.`);
    }
    return { productId, name: product.name, unitPrice: product.price, quantity };
  });

  const subtotal = Number(
    lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0).toFixed(2)
  );

  return createOrder({
    userId: input.userId,
    lines,
    subtotal,
    shippingAddress: input.shippingAddress
  });
}

export function getOrdersForUser(userId: string): Order[] {
  return listOrdersForUser(userId);
}

export function getAllOrders(): Order[] {
  return listAllOrders();
}

export function getOrderForRequester(id: string, requester: { id: string; role: string }): Order {
  const order = findOrderById(id);
  if (!order) throw AppError.notFound('Order');
  if (order.userId !== requester.id && requester.role !== 'admin') {
    throw AppError.forbidden("You don't have access to this order.");
  }
  return order;
}

export function changeOrderStatus(id: string, status: OrderStatus): Order {
  const updated = updateOrderStatus(id, status);
  if (!updated) throw AppError.notFound('Order');
  return updated;
}
