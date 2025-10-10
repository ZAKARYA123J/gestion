import { useState } from "react";
import { products } from '../data/products.ts';

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface Order {
  id: number;
  items: OrderItem[];
  status: string;
  date: string;
  total: number;
}

export const useOrders = (initialOrder: Order[] = []) => {
  const [orders, setOrders] = useState<Order[]>(initialOrder);

  const calculateTotal = (items: OrderItem[]): number => {
    return items.reduce((sum: number, item: OrderItem) => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        return sum + (product.price * item.quantity);
      }
      throw new Error(`Product with id ${item.productId} not found`);
    }, 0);
  };

  const createOrder = (orderData: { items: OrderItem[] }): Order => {
    const total = calculateTotal(orderData.items);
    const newOrder: Order = {
      id: orders.length + 1,
      ...orderData,
      status: "En attente",
      date: new Date().toISOString(),
      total: total
    };
    
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    return newOrder;
  };

  // You might want to return other values as well
  return {
    orders,
    createOrder,
    calculateTotal
  };
};