import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  children?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  children,
  size = 'md'
}: EmptyStateProps) {
  const sizeClasses = {
    sm: {
      container: 'py-8',
      icon: 'w-12 h-12',
      title: 'text-lg',
      description: 'text-sm',
      spacing: 'space-y-3'
    },
    md: {
      container: 'py-12',
      icon: 'w-16 h-16',
      title: 'text-xl',
      description: 'text-base',
      spacing: 'space-y-4'
    },
    lg: {
      container: 'py-16',
      icon: 'w-20 h-20',
      title: 'text-2xl',
      description: 'text-lg',
      spacing: 'space-y-6'
    }
  };

  const classes = sizeClasses[size];

  return (
    <div className={`text-center ${classes.container}`}>
      <div className={`flex flex-col items-center ${classes.spacing}`}>
        {Icon && (
          <div className="flex items-center justify-center">
            <Icon className={`${classes.icon} text-gray-400`} />
          </div>
        )}

        <div className="space-y-2">
          <h3 className={`font-semibold text-gray-900 ${classes.title}`}>
            {title}
          </h3>
          {description && (
            <p className={`text-gray-500 max-w-md mx-auto ${classes.description}`}>
              {description}
            </p>
          )}
        </div>

        {action && (
          <button
            onClick={action.onClick}
            className={`inline-flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              action.variant === 'secondary'
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {action.label}
          </button>
        )}

        {children}
      </div>
    </div>
  );
}

// Specialized empty states
export function EmptyProducts({ onAddProduct }: { onAddProduct?: () => void }) {
  return (
    <EmptyState
      title="Aucun produit trouvé"
      description="Commencez par ajouter des produits à votre catalogue pour pouvoir gérer votre inventaire."
      action={onAddProduct ? {
        label: "Ajouter un produit",
        onClick: onAddProduct
      } : undefined}
    />
  );
}

export function EmptyOrders() {
  return (
    <EmptyState
      title="Aucune commande"
      description="Les nouvelles commandes apparaîtront ici. Partagez votre catalogue pour commencer à recevoir des commandes."
    />
  );
}

export function EmptyInvoices({ onCreateInvoice }: { onCreateInvoice?: () => void }) {
  return (
    <EmptyState
      title="Aucune facture"
      description="Créez votre première facture pour commencer à gérer vos paiements et suivre vos revenus."
      action={onCreateInvoice ? {
        label: "Créer une facture",
        onClick: onCreateInvoice
      } : undefined}
    />
  );
}

export function EmptyCart({ onBrowseProducts }: { onBrowseProducts?: () => void }) {
  return (
    <EmptyState
      title="Votre panier est vide"
      description="Parcourez notre catalogue et ajoutez des produits à votre panier pour passer commande."
      action={onBrowseProducts ? {
        label: "Parcourir les produits",
        onClick: onBrowseProducts
      } : undefined}
    />
  );
}

export function EmptySearch({ searchTerm, onClearSearch }: {
  searchTerm: string;
  onClearSearch?: () => void;
}) {
  return (
    <EmptyState
      title="Aucun résultat trouvé"
      description={`Aucun résultat pour "${searchTerm}". Essayez de modifier vos critères de recherche.`}
      action={onClearSearch ? {
        label: "Effacer la recherche",
        onClick: onClearSearch,
        variant: "secondary"
      } : undefined}
      size="sm"
    />
  );
}
