import { Products } from "./products";

export interface OrderItem {
  id: number;
  productId: number;
  product: Products;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  date: string;
  deliveryDate: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  notes?: string;
  paymentMethod: 'card' | 'cash' | 'transfer' | 'check';
  paymentStatus: 'pending' | 'paid' | 'refunded';
}

export const sampleOrders: Order[] = [
  {
    id: 1,
    orderNumber: "CMD-2024-001",
    date: "2024-01-10",
    deliveryDate: "2024-01-15",
    status: "delivered",
    customerName: "Restaurant Le Jardin",
    customerEmail: "contact@restaurant-lejardin.com",
    customerPhone: "+212 5 22 44 55 66",
    deliveryAddress: "123 Rue de la Paix, Casablanca, Maroc",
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
        quantity: 10,
        unitPrice: 85,
        total: 850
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
        quantity: 5,
        unitPrice: 35,
        total: 175
      }
    ],
    subtotal: 1025,
    shippingCost: 50,
    taxRate: 20,
    taxAmount: 205,
    total: 1280,
    notes: "Livraison avant 10h",
    paymentMethod: "transfer",
    paymentStatus: "paid"
  },
  {
    id: 2,
    orderNumber: "CMD-2024-002",
    date: "2024-01-18",
    deliveryDate: "2024-01-22",
    status: "shipped",
    customerName: "Épicerie Bio Nature",
    customerEmail: "commandes@bio-nature.ma",
    customerPhone: "+212 5 37 66 77 88",
    deliveryAddress: "456 Avenue Mohammed V, Rabat, Maroc",
    items: [
      {
        id: 3,
        productId: 2,
        product: {
          id: 2,
          name: "Huile d'olive extra vierge bio 1L",
          price: 110,
          category: "Huile"
        },
        quantity: 8,
        unitPrice: 110,
        total: 880
      },
      {
        id: 4,
        productId: 6,
        product: {
          id: 6,
          name: "Miel naturel de la région (500g)",
          price: 95,
          category: "Miel"
        },
        quantity: 3,
        unitPrice: 95,
        total: 285
      }
    ],
    subtotal: 1165,
    shippingCost: 30,
    taxRate: 20,
    taxAmount: 239,
    total: 1434,
    paymentMethod: "card",
    paymentStatus: "paid"
  },
  {
    id: 3,
    orderNumber: "CMD-2024-003",
    date: "2024-01-25",
    deliveryDate: "2024-01-30",
    status: "preparing",
    customerName: "Hôtel Atlas",
    customerEmail: "achats@hotel-atlas.com",
    customerPhone: "+212 5 24 33 44 55",
    deliveryAddress: "789 Boulevard Zerktouni, Marrakech, Maroc",
    items: [
      {
        id: 5,
        productId: 5,
        product: {
          id: 5,
          name: "Tapenade d'olives noires (250g)",
          price: 55,
          category: "Tapenade"
        },
        quantity: 12,
        unitPrice: 55,
        total: 660
      },
      {
        id: 6,
        productId: 4,
        product: {
          id: 4,
          name: "Olives Beldi marinées (500g)",
          price: 40,
          category: "Olives"
        },
        quantity: 8,
        unitPrice: 40,
        total: 320
      }
    ],
    subtotal: 980,
    shippingCost: 40,
    taxRate: 20,
    taxAmount: 204,
    total: 1224,
    notes: "Fragile - Manipuler avec soin",
    paymentMethod: "transfer",
    paymentStatus: "paid"
  },
  {
    id: 4,
    orderNumber: "CMD-2024-004",
    date: "2024-02-01",
    deliveryDate: "2024-02-05",
    status: "pending",
    customerName: "Coopérative Agricole du Sud",
    customerEmail: "contact@coop-sud.ma",
    customerPhone: "+212 5 28 99 88 77",
    deliveryAddress: "321 Rue des Oliviers, Agadir, Maroc",
    items: [
      {
        id: 7,
        productId: 7,
        product: {
          id: 7,
          name: "Savon à l'huile d'olive",
          price: 25,
          category: "Dérivés"
        },
        quantity: 20,
        unitPrice: 25,
        total: 500
      },
      {
        id: 8,
        productId: 8,
        product: {
          id: 8,
          name: "Confiture d'olives (300g)",
          price: 45,
          category: "Dérivés"
        },
        quantity: 6,
        unitPrice: 45,
        total: 270
      }
    ],
    subtotal: 770,
    shippingCost: 25,
    taxRate: 20,
    taxAmount: 159,
    total: 954,
    paymentMethod: "cash",
    paymentStatus: "pending"
  },
  {
    id: 5,
    orderNumber: "CMD-2024-005",
    date: "2024-02-05",
    deliveryDate: "2024-02-10",
    status: "confirmed",
    customerName: "Supermarché Al Baraka",
    customerEmail: "procurement@albaraka-market.com",
    customerPhone: "+212 5 35 77 88 99",
    deliveryAddress: "654 Avenue Hassan II, Fès, Maroc",
    items: [
      {
        id: 9,
        productId: 1,
        product: {
          id: 1,
          name: "Huile d'olive extra vierge bio",
          price: 85,
          category: "Huile"
        },
        quantity: 15,
        unitPrice: 85,
        total: 1275
      },
      {
        id: 10,
        productId: 6,
        product: {
          id: 6,
          name: "Miel naturel de la région (500g)",
          price: 95,
          category: "Miel"
        },
        quantity: 4,
        unitPrice: 95,
        total: 380
      }
    ],
    subtotal: 1655,
    shippingCost: 35,
    taxRate: 20,
    taxAmount: 338,
    total: 2028,
    notes: "Livraison en matinée uniquement",
    paymentMethod: "transfer",
    paymentStatus: "paid"
  },
  {
    id: 6,
    orderNumber: "CMD-2024-006",
    date: "2024-02-08",
    deliveryDate: "2024-02-12",
    status: "cancelled",
    customerName: "Restaurant Méditerranée",
    customerEmail: "orders@restaurant-med.com",
    customerPhone: "+212 5 22 11 22 33",
    deliveryAddress: "987 Corniche Ain Diab, Casablanca, Maroc",
    items: [
      {
        id: 11,
        productId: 2,
        product: {
          id: 2,
          name: "Huile d'olive extra vierge bio 1L",
          price: 110,
          category: "Huile"
        },
        quantity: 6,
        unitPrice: 110,
        total: 660
      }
    ],
    subtotal: 660,
    shippingCost: 30,
    taxRate: 20,
    taxAmount: 138,
    total: 828,
    notes: "Annulée à la demande du client",
    paymentMethod: "card",
    paymentStatus: "refunded"
  }
];

export const getOrderStatusColor = (status: Order['status']): string => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'confirmed':
      return 'bg-blue-100 text-blue-800';
    case 'preparing':
      return 'bg-orange-100 text-orange-800';
    case 'shipped':
      return 'bg-purple-100 text-purple-800';
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getOrderStatusLabel = (status: Order['status']): string => {
  switch (status) {
    case 'pending':
      return 'En attente';
    case 'confirmed':
      return 'Confirmée';
    case 'preparing':
      return 'En préparation';
    case 'shipped':
      return 'Expédiée';
    case 'delivered':
      return 'Livrée';
    case 'cancelled':
      return 'Annulée';
    default:
      return 'Inconnu';
  }
};

export const getPaymentStatusColor = (status: Order['paymentStatus']): string => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'paid':
      return 'bg-green-100 text-green-800';
    case 'refunded':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getPaymentStatusLabel = (status: Order['paymentStatus']): string => {
  switch (status) {
    case 'pending':
      return 'En attente';
    case 'paid':
      return 'Payé';
    case 'refunded':
      return 'Remboursé';
    default:
      return 'Inconnu';
  }
};
