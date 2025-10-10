import {
  Home,
  ClipboardList,
  ShoppingCart,
  Package,
  Settings,
  FileText,
} from "lucide-react";
export interface Products {
  id: number;
  name: string;
  price: number;
  category: string;
}
export const products: Products[] = [
  {
    id: 1,
    name: "Huile d'olive extra vierge bio ",
    price: 85,
    category: "Huile",
  },
  {
    id: 2,
    name: "Huile d'olive extra vierge bio 1L",
    price: 110,
    category: "Huile",
  },
  {
    id: 3,
    name: "Olives Beldi naturelles (500g)",
    price: 35,
    category: "Olives",
  },
  {
    id: 4,
    name: "Olives Beldi marinées (500g)",
    price: 40,
    category: "Olives",
  },
  {
    id: 5,
    name: "Tapenade d'olives noires (250g)",
    price: 55,
    category: "Tapenade",
  },
  {
    id: 6,
    name: "Miel naturel de la région (500g)",
    price: 95,
    category: "Miel",
  },
  { id: 7, name: "Savon à l'huile d'olive", price: 25, category: "Dérivés" },
  { id: 8, name: "Confiture d'olives (300g)", price: 45, category: "Dérivés" },
];
export const menuItems = [
  {
    label: "Accueil",
    href: "/",
    icon: Home,
  },
  {
    label: "Produits",
    href: "/produits",
    icon: Package,
  },
  {
    label: "Commandes",
    href: "/commandes",
    icon: ClipboardList,
  },
  {
    label: "Factures",
    href: "/factures",
    icon: FileText,
  },
  {
    label: "Panier",
    href: "/panier",
    icon: ShoppingCart,
  },
  {
    label: "Paramètres",
    href: "/parametres",
    icon: Settings,
  },
];
