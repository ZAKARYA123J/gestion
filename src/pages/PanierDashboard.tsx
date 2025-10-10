import React, { useState, useMemo } from "react";
import {
  sampleCart,
  Cart,
  CartItem,
  addItemToCart,
  removeItemFromCart,
  updateItemQuantity,
  clearCart,
  formatCurrency,
} from "../data/cart";
import { products } from "../data/products";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Package,
  CreditCard,
  Truck,
  ArrowRight,
  ShoppingBag,
  X,
  Check,
} from "lucide-react";

export default function PanierDashboard() {
  const [cart, setCart] = useState<Cart>(sampleCart);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAddProducts, setShowAddProducts] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<
    "info" | "payment" | "confirmation"
  >("info");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "cash" | "transfer"
  >("card");

  // Calculate cart summary
  const cartSummary = useMemo(() => {
    const totalItems = cart.items.length;
    const totalQuantity = cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    return {
      totalItems,
      totalQuantity,
      subtotal: cart.subtotal,
      taxAmount: cart.taxAmount,
      shippingCost: cart.shippingCost,
      total: cart.total,
    };
  }, [cart]);

  const handleAddToCart = (productId: number, quantity: number = 1) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      setCart((prevCart) => addItemToCart(prevCart, product, quantity));
    }
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    setCart((prevCart) => updateItemQuantity(prevCart, itemId, newQuantity));
  };

  const handleRemoveItem = (itemId: number) => {
    setCart((prevCart) => removeItemFromCart(prevCart, itemId));
  };

  const handleClearCart = () => {
    if (window.confirm("Êtes-vous sûr de vouloir vider votre panier ?")) {
      setCart((prevCart) => clearCart(prevCart));
    }
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      alert("Votre panier est vide");
      return;
    }
    setShowCheckout(true);
    setCheckoutStep("info");
  };

  const handleProcessOrder = () => {
    // Here you would normally process the order
    setCheckoutStep("confirmation");
    // Clear cart after successful order
    setTimeout(() => {
      setCart((prevCart) => clearCart(prevCart));
      setShowCheckout(false);
      setCheckoutStep("info");
      setCustomerInfo({ name: "", email: "", phone: "", address: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Mon Panier
            </h1>
            <p className="text-gray-600">
              {cartSummary.totalItems === 0
                ? "Votre panier est vide"
                : `${cartSummary.totalItems} article${cartSummary.totalItems > 1 ? "s" : ""} dans votre panier`}
            </p>
          </div>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <button
              onClick={() => setShowAddProducts(true)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={20} />
              <span>Ajouter produits</span>
            </button>
            {cart.items.length > 0 && (
              <button
                onClick={handleClearCart}
                className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 size={20} />
                <span>Vider</span>
              </button>
            )}
          </div>
        </div>

        {cart.items.length === 0 ? (
          // Empty Cart State
          <div className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Votre panier est vide
            </h3>
            <p className="text-gray-500 mb-6">
              Commencez par ajouter des produits à votre panier
            </p>
            <button
              onClick={() => setShowAddProducts(true)}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ShoppingBag size={20} />
              <span>Parcourir les produits</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Articles ({cartSummary.totalQuantity})
                  </h2>
                </div>
                <div className="divide-y">
                  {cart.items.map((item) => (
                    <CartItemCard
                      key={item.id}
                      item={item}
                      onUpdateQuantity={handleUpdateQuantity}
                      onRemove={handleRemoveItem}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border sticky top-4">
                <div className="p-6 border-b">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Récapitulatif
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sous-total</span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(cartSummary.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">TVA (20%)</span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(cartSummary.taxAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Livraison
                      {cartSummary.subtotal >= 500 && (
                        <span className="text-green-600 text-sm ml-1">
                          (Gratuite)
                        </span>
                      )}
                    </span>
                    <span className="font-medium text-gray-900">
                      {cartSummary.shippingCost === 0
                        ? "Gratuite"
                        : formatCurrency(cartSummary.shippingCost)}
                    </span>
                  </div>
                  {cartSummary.subtotal < 500 && (
                    <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                      Ajoutez {formatCurrency(500 - cartSummary.subtotal)} pour
                      bénéficier de la livraison gratuite
                    </div>
                  )}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">
                        Total
                      </span>
                      <span className="text-xl font-bold text-gray-900">
                        {formatCurrency(cartSummary.total)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <CreditCard size={20} />
                    <span>Passer commande</span>
                    <ArrowRight size={16} />
                  </button>
                  <div className="text-xs text-gray-500 text-center">
                    Paiement sécurisé • Livraison rapide
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Products Modal */}
        {showAddProducts && (
          <AddProductsModal
            onClose={() => setShowAddProducts(false)}
            onAddToCart={handleAddToCart}
          />
        )}

        {/* Checkout Modal */}
        {showCheckout && (
          <CheckoutModal
            cart={cart}
            step={checkoutStep}
            customerInfo={customerInfo}
            paymentMethod={paymentMethod}
            onClose={() => setShowCheckout(false)}
            onUpdateCustomerInfo={setCustomerInfo}
            onUpdatePaymentMethod={setPaymentMethod}
            onNextStep={() => setCheckoutStep("payment")}
            onPrevStep={() => setCheckoutStep("info")}
            onProcessOrder={handleProcessOrder}
          />
        )}
      </div>
    </div>
  );
}

// Cart Item Component
interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
}

function CartItemCard({ item, onUpdateQuantity, onRemove }: CartItemCardProps) {
  return (
    <div className="p-6">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
          <Package size={24} className="text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            {item.product.name}
          </h3>
          <div className="flex items-center space-x-2 mb-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {item.product.category}
            </span>
            <span className="text-sm text-gray-500">
              {formatCurrency(item.unitPrice)} / unité
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                disabled={item.quantity <= 1}
              >
                <Minus
                  size={16}
                  className={
                    item.quantity <= 1 ? "text-gray-300" : "text-gray-600"
                  }
                />
              </button>
              <span className="text-lg font-medium text-gray-900 min-w-[3ch] text-center">
                {item.quantity}
              </span>
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Plus size={16} className="text-gray-600" />
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-lg font-bold text-gray-900">
                {formatCurrency(item.total)}
              </span>
              <button
                onClick={() => onRemove(item.id)}
                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Supprimer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add Products Modal
interface AddProductsModalProps {
  onClose: () => void;
  onAddToCart: (productId: number, quantity: number) => void;
}

function AddProductsModal({ onClose, onAddToCart }: AddProductsModalProps) {
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const handleAddToCart = (productId: number) => {
    const quantity = quantities[productId] || 1;
    onAddToCart(productId, quantity);
    setQuantities((prev) => ({ ...prev, [productId]: 1 }));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setQuantities((prev) => ({ ...prev, [productId]: Math.max(1, quantity) }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            Ajouter des produits
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-gray-50 rounded-lg p-4">
                <div className="mb-3">
                  <h3 className="font-medium text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {product.category}
                    </span>
                    <span className="text-lg font-bold text-blue-600">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          (quantities[product.id] || 1) - 1,
                        )
                      }
                      className="p-1 rounded-full hover:bg-white transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium min-w-[2ch] text-center">
                      {quantities[product.id] || 1}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          (quantities[product.id] || 1) + 1,
                        )
                      }
                      className="p-1 rounded-full hover:bg-white transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className="flex items-center space-x-1 text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <ShoppingCart size={14} />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Checkout Modal
interface CheckoutModalProps {
  cart: Cart;
  step: "info" | "payment" | "confirmation";
  customerInfo: any;
  paymentMethod: string;
  onClose: () => void;
  onUpdateCustomerInfo: (info: any) => void;
  onUpdatePaymentMethod: (method: any) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onProcessOrder: () => void;
}

function CheckoutModal({
  cart,
  step,
  customerInfo,
  paymentMethod,
  onClose,
  onUpdateCustomerInfo,
  onUpdatePaymentMethod,
  onNextStep,
  onPrevStep,
  onProcessOrder,
}: CheckoutModalProps) {
  const handleCustomerInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      customerInfo.name &&
      customerInfo.email &&
      customerInfo.phone &&
      customerInfo.address
    ) {
      onNextStep();
    }
  };

  if (step === "confirmation") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check size={32} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Commande confirmée!
            </h2>
            <p className="text-gray-600">
              Votre commande a été traitée avec succès. Vous recevrez un email
              de confirmation.
            </p>
          </div>
          <div className="text-sm text-gray-500">
            Redirection automatique...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {step === "info" ? "Informations de livraison" : "Paiement"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {step === "info" ? (
            <form onSubmit={handleCustomerInfoSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={customerInfo.name}
                  onChange={(e) =>
                    onUpdateCustomerInfo({
                      ...customerInfo,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={customerInfo.email}
                  onChange={(e) =>
                    onUpdateCustomerInfo({
                      ...customerInfo,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  required
                  value={customerInfo.phone}
                  onChange={(e) =>
                    onUpdateCustomerInfo({
                      ...customerInfo,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse de livraison *
                </label>
                <textarea
                  required
                  rows={3}
                  value={customerInfo.address}
                  onChange={(e) =>
                    onUpdateCustomerInfo({
                      ...customerInfo,
                      address: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Continuer
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Méthode de paiement
                </h3>
                <div className="space-y-3">
                  {[
                    { id: "card", label: "Carte bancaire", icon: CreditCard },
                    { id: "transfer", label: "Virement bancaire", icon: Truck },
                    {
                      id: "cash",
                      label: "Espèces à la livraison",
                      icon: Package,
                    },
                  ].map(({ id, label, icon: Icon }) => (
                    <label
                      key={id}
                      className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={id}
                        checked={paymentMethod === id}
                        onChange={(e) => onUpdatePaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <Icon size={20} className="mr-3 text-gray-400" />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Récapitulatif de commande
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Sous-total:</span>
                    <span>{formatCurrency(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TVA:</span>
                    <span>{formatCurrency(cart.taxAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison:</span>
                    <span>
                      {cart.shippingCost === 0
                        ? "Gratuite"
                        : formatCurrency(cart.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t">
                    <span>Total:</span>
                    <span>{formatCurrency(cart.total)}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between space-x-3">
                <button
                  onClick={onPrevStep}
                  className="px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Retour
                </button>
                <button
                  onClick={onProcessOrder}
                  className="flex-1 px-6 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors"
                >
                  Confirmer la commande
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
