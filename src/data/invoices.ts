import { Products } from "./products";

export interface InvoiceItem {
  id: number;
  productId: number;
  product: Products;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  notes?: string;
}

export const sampleInvoices: Invoice[] = [
  {
    id: 1,
    invoiceNumber: "INV-2024-001",
    date: "2024-01-15",
    dueDate: "2024-02-15",
    status: "paid",
    clientName: "Restaurant Le Jardin",
    clientEmail: "contact@restaurant-lejardin.com",
    clientAddress: "123 Rue de la Paix, Casablanca, Maroc",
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
    taxRate: 20,
    taxAmount: 205,
    total: 1230,
    notes: "Livraison gratuite pour commandes supérieures à 1000 DH"
  },
  {
    id: 2,
    invoiceNumber: "INV-2024-002",
    date: "2024-01-20",
    dueDate: "2024-02-20",
    status: "sent",
    clientName: "Épicerie Bio Nature",
    clientEmail: "commandes@bio-nature.ma",
    clientAddress: "456 Avenue Mohammed V, Rabat, Maroc",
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
    taxRate: 20,
    taxAmount: 233,
    total: 1398
  },
  {
    id: 3,
    invoiceNumber: "INV-2024-003",
    date: "2024-01-25",
    dueDate: "2024-02-25",
    status: "overdue",
    clientName: "Hôtel Atlas",
    clientEmail: "achats@hotel-atlas.com",
    clientAddress: "789 Boulevard Zerktouni, Marrakech, Maroc",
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
    taxRate: 20,
    taxAmount: 196,
    total: 1176,
    notes: "Rappel de paiement envoyé"
  },
  {
    id: 4,
    invoiceNumber: "INV-2024-004",
    date: "2024-02-01",
    dueDate: "2024-03-01",
    status: "draft",
    clientName: "Coopérative Agricole du Sud",
    clientEmail: "contact@coop-sud.ma",
    clientAddress: "321 Rue des Oliviers, Agadir, Maroc",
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
    taxRate: 20,
    taxAmount: 154,
    total: 924
  },
  {
    id: 5,
    invoiceNumber: "INV-2024-005",
    date: "2024-02-05",
    dueDate: "2024-03-05",
    status: "sent",
    clientName: "Supermarché Al Baraka",
    clientEmail: "procurement@albaraka-market.com",
    clientAddress: "654 Avenue Hassan II, Fès, Maroc",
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
    taxRate: 20,
    taxAmount: 331,
    total: 1986,
    notes: "Remise de 5% appliquée sur le total"
  }
];

export const getInvoiceStatusColor = (status: Invoice['status']): string => {
  switch (status) {
    case 'draft':
      return 'bg-gray-100 text-gray-800';
    case 'sent':
      return 'bg-blue-100 text-blue-800';
    case 'paid':
      return 'bg-green-100 text-green-800';
    case 'overdue':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getInvoiceStatusLabel = (status: Invoice['status']): string => {
  switch (status) {
    case 'draft':
      return 'Brouillon';
    case 'sent':
      return 'Envoyée';
    case 'paid':
      return 'Payée';
    case 'overdue':
      return 'En retard';
    default:
      return 'Inconnu';
  }
};
