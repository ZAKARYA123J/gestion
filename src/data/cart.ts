import { Products } from "./products";

export interface CartItem {
  id: number;
  productId: number;
  product: Products;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  shippingCost: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartSummary {
  totalItems: number;
  totalQuantity: number;
  subtotal: number;
  taxAmount: number;
  shippingCost: number;
  total: number;
}

// Sample cart data
export const sampleCart: Cart = {
  id: "cart-001",
  items: [
    {
      id: 1,
      productId: 1,
      product: {
        id: 1,
        name: "Huile d'olive extra vierge bio",
        price: 85,
        category: "Huile"
      },
      quantity: 2,
      unitPrice: 85,
      total: 170
    },
    {
      id: 2,
      productId: 3,
      product: {
        id: 3,
        name: "Olives Beldi naturelles (500g)",
        price: 35,
        category: "Olives"
      },
      quantity: 3,
      unitPrice: 35,
      total: 105
    },
    {
      id: 3,
      productId: 6,
      product: {
        id: 6,
        name: "Miel naturel de la région (500g)",
        price: 95,
        category: "Miel"
      },
      quantity: 1,
      unitPrice: 95,
      total: 95
    }
  ],
  subtotal: 370,
  taxRate: 20,
  taxAmount: 74,
  shippingCost: 30,
  total: 474,
  createdAt: "2024-02-08T10:00:00Z",
  updatedAt: "2024-02-08T14:30:00Z"
};

// Cart utility functions
export const calculateCartSummary = (items: CartItem[]): CartSummary => {
  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const taxRate = 20; // 20% tax rate
  const taxAmount = (subtotal * taxRate) / 100;
  const shippingCost = subtotal >= 500 ? 0 : 30; // Free shipping over 500 DH
  const total = subtotal + taxAmount + shippingCost;

  return {
    totalItems,
    totalQuantity,
    subtotal,
    taxAmount,
    shippingCost,
    total
  };
};

export const addItemToCart = (cart: Cart, product: Products, quantity: number = 1): Cart => {
  const existingItemIndex = cart.items.findIndex(item => item.productId === product.id);

  let updatedItems: CartItem[];

  if (existingItemIndex >= 0) {
    // Update existing item
    updatedItems = cart.items.map((item, index) => {
      if (index === existingItemIndex) {
        const newQuantity = item.quantity + quantity;
        return {
          ...item,
          quantity: newQuantity,
          total: newQuantity * item.unitPrice
        };
      }
      return item;
    });
  } else {
    // Add new item
    const newItem: CartItem = {
      id: Date.now(), // Simple ID generation
      productId: product.id,
      product,
      quantity,
      unitPrice: product.price,
      total: product.price * quantity
    };
    updatedItems = [...cart.items, newItem];
  }

  const summary = calculateCartSummary(updatedItems);

  return {
    ...cart,
    items: updatedItems,
    subtotal: summary.subtotal,
    taxAmount: summary.taxAmount,
    shippingCost: summary.shippingCost,
    total: summary.total,
    updatedAt: new Date().toISOString()
  };
};

export const removeItemFromCart = (cart: Cart, itemId: number): Cart => {
  const updatedItems = cart.items.filter(item => item.id !== itemId);
  const summary = calculateCartSummary(updatedItems);

  return {
    ...cart,
    items: updatedItems,
    subtotal: summary.subtotal,
    taxAmount: summary.taxAmount,
    shippingCost: summary.shippingCost,
    total: summary.total,
    updatedAt: new Date().toISOString()
  };
};

export const updateItemQuantity = (cart: Cart, itemId: number, newQuantity: number): Cart => {
  if (newQuantity <= 0) {
    return removeItemFromCart(cart, itemId);
  }

  const updatedItems = cart.items.map(item => {
    if (item.id === itemId) {
      return {
        ...item,
        quantity: newQuantity,
        total: newQuantity * item.unitPrice
      };
    }
    return item;
  });

  const summary = calculateCartSummary(updatedItems);

  return {
    ...cart,
    items: updatedItems,
    subtotal: summary.subtotal,
    taxAmount: summary.taxAmount,
    shippingCost: summary.shippingCost,
    total: summary.total,
    updatedAt: new Date().toISOString()
  };
};

export const clearCart = (cart: Cart): Cart => {
  return {
    ...cart,
    items: [],
    subtotal: 0,
    taxAmount: 0,
    shippingCost: 0,
    total: 0,
    updatedAt: new Date().toISOString()
  };
};

export const getCartItemCount = (cart: Cart): number => {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};
