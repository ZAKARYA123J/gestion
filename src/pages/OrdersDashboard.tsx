import { useState, useMemo } from "react";
import {
  sampleOrders,
  Order,
  getOrderStatusColor,
  getOrderStatusLabel,
  getPaymentStatusColor,
  getPaymentStatusLabel,
} from "../data/orders";
import {
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  X,
  Eye,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
} from "lucide-react";

export default function OrdersDashboard() {
  const [orders, setOrders] = useState<Order[]>(sampleOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<Order["status"] | "all">(
    "all",
  );
  const [paymentFilter, setPaymentFilter] = useState<
    Order["paymentStatus"] | "all"
  >("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      const matchesPayment =
        paymentFilter === "all" || order.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, searchTerm, statusFilter, paymentFilter]);

  // Statistics
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const totalRevenue = orders
      .filter((order) => order.paymentStatus === "paid")
      .reduce((sum, order) => sum + order.total, 0);

    const pendingOrders = orders.filter(
      (order) => order.status === "pending",
    ).length;
    const deliveredOrders = orders.filter(
      (order) => order.status === "delivered",
    ).length;
    const shippedOrders = orders.filter(
      (order) => order.status === "shipped",
    ).length;
    const preparingOrders = orders.filter(
      (order) => order.status === "preparing",
    ).length;

    return {
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders,
      shippedOrders,
      preparingOrders,
    };
  }, [orders]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleUpdateOrderStatus = (
    orderId: number,
    newStatus: Order["status"],
  ) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Gestion des Commandes
            </h1>
            <p className="text-gray-600">
              Suivez et gérez toutes vos commandes
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  Total Commandes
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.totalOrders}
                </p>
              </div>
              <div className="p-3 rounded-full bg-blue-50">
                <Package size={24} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  Chiffre d'Affaires
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(stats.totalRevenue)}
                </p>
              </div>
              <div className="p-3 rounded-full bg-green-50">
                <CheckCircle size={24} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  En Préparation
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.preparingOrders}
                </p>
              </div>
              <div className="p-3 rounded-full bg-orange-50">
                <Clock size={24} className="text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  Expédiées
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.shippedOrders}
                </p>
              </div>
              <div className="p-3 rounded-full bg-purple-50">
                <Truck size={24} className="text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Rechercher par numéro, client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as Order["status"] | "all")
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmée</option>
              <option value="preparing">En préparation</option>
              <option value="shipped">Expédiée</option>
              <option value="delivered">Livrée</option>
              <option value="cancelled">Annulée</option>
            </select>

            {/* Payment Filter */}
            <select
              value={paymentFilter}
              onChange={(e) =>
                setPaymentFilter(
                  e.target.value as Order["paymentStatus"] | "all",
                )
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les paiements</option>
              <option value="pending">En attente</option>
              <option value="paid">Payé</option>
              <option value="refunded">Remboursé</option>
            </select>
          </div>

          <div className="mt-3 text-sm text-gray-600">
            {filteredOrders.length} sur {orders.length} commandes
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucune commande trouvée
              </h3>
              <p className="text-gray-500">
                {searchTerm || statusFilter !== "all" || paymentFilter !== "all"
                  ? "Essayez de modifier vos critères de recherche"
                  : "Aucune commande disponible"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onView={handleViewOrder}
                  onUpdateStatus={handleUpdateOrderStatus}
                />
              ))}
            </div>
          )}
        </div>

        {/* Order Detail Modal */}
        {isDetailOpen && selectedOrder && (
          <OrderDetailModal
            order={selectedOrder}
            onClose={() => {
              setIsDetailOpen(false);
              setSelectedOrder(null);
            }}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        )}
      </div>
    </div>
  );
}

// Order Card Component
interface OrderCardProps {
  order: Order;
  onView: (order: Order) => void;
  onUpdateStatus: (orderId: number, status: Order["status"]) => void;
}

function OrderCard({ order, onView, onUpdateStatus }: OrderCardProps) {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getNextStatus = (
    currentStatus: Order["status"],
  ): Order["status"] | null => {
    switch (currentStatus) {
      case "pending":
        return "confirmed";
      case "confirmed":
        return "preparing";
      case "preparing":
        return "shipped";
      case "shipped":
        return "delivered";
      default:
        return null;
    }
  };

  const nextStatus = getNextStatus(order.status);

  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-gray-900">
              {order.orderNumber}
            </h3>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(order.status)}`}
            >
              {getOrderStatusLabel(order.status)}
            </span>
          </div>
          <button
            onClick={() => onView(order)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Voir détails"
          >
            <Eye size={16} />
          </button>
        </div>

        {/* Customer Info */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <User size={16} className="text-gray-400" />
            <span className="font-medium text-gray-900">
              {order.customerName}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Phone size={16} className="text-gray-400" />
            <span className="text-gray-600">{order.customerPhone}</span>
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar size={16} className="text-gray-400" />
            <span className="text-gray-600">
              Commande: {formatDate(order.date)}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck size={16} className="text-gray-400" />
            <span className="text-gray-600">
              Livraison: {formatDate(order.deliveryDate)}
            </span>
          </div>
        </div>

        {/* Items Preview */}
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">
            {order.items.length} article{order.items.length > 1 ? "s" : ""}
          </div>
          <div className="space-y-1">
            {order.items.slice(0, 2).map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate mr-2">
                  {item.product.name} x{item.quantity}
                </span>
                <span className="text-gray-900 font-medium">
                  {formatCurrency(item.total)}
                </span>
              </div>
            ))}
            {order.items.length > 2 && (
              <div className="text-xs text-gray-500 italic">
                +{order.items.length - 2} autre
                {order.items.length - 2 > 1 ? "s" : ""} article
                {order.items.length - 2 > 1 ? "s" : ""}
              </div>
            )}
          </div>
        </div>

        {/* Payment Status */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}
          >
            {getPaymentStatusLabel(order.paymentStatus)}
          </span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(order.total)}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Méthode:{" "}
            {order.paymentMethod === "card"
              ? "Carte"
              : order.paymentMethod === "cash"
                ? "Espèces"
                : order.paymentMethod === "transfer"
                  ? "Virement"
                  : "Chèque"}
          </div>
          <div className="flex space-x-2">
            {nextStatus && (
              <button
                onClick={() => onUpdateStatus(order.id, nextStatus)}
                className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors"
              >
                {nextStatus === "confirmed" && "Confirmer"}
                {nextStatus === "preparing" && "Préparer"}
                {nextStatus === "shipped" && "Expédier"}
                {nextStatus === "delivered" && "Livrer"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Order Detail Modal
interface OrderDetailModalProps {
  order: Order;
  onClose: () => void;
  onUpdateStatus: (orderId: number, status: Order["status"]) => void;
}

function OrderDetailModal({ order, onClose }: OrderDetailModalProps) {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold text-gray-900">
              {order.orderNumber}
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getOrderStatusColor(order.status)}`}
            >
              {getOrderStatusLabel(order.status)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Order Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Informations commande
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Date de commande
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDate(order.date)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Truck size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Date de livraison
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDate(order.deliveryDate)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Statut paiement
                    </div>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}
                    >
                      {getPaymentStatusLabel(order.paymentStatus)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Informations client
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {order.customerName}
                    </div>
                    <div className="text-sm text-gray-600">Nom du client</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {order.customerEmail}
                    </div>
                    <div className="text-sm text-gray-600">Adresse email</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {order.customerPhone}
                    </div>
                    <div className="text-sm text-gray-600">Téléphone</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-gray-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">
                      {order.deliveryAddress}
                    </div>
                    <div className="text-sm text-gray-600">
                      Adresse de livraison
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Articles commandés
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-700">
                      Article
                    </th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">
                      Catégorie
                    </th>
                    <th className="text-right py-3 px-2 font-medium text-gray-700">
                      Prix unitaire
                    </th>
                    <th className="text-center py-3 px-2 font-medium text-gray-700">
                      Quantité
                    </th>
                    <th className="text-right py-3 px-2 font-medium text-gray-700">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-4 px-2">
                        <div className="font-medium text-gray-900">
                          {item.product.name}
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {item.product.category}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-right text-gray-900">
                        {formatCurrency(item.unitPrice)}
                      </td>
                      <td className="py-4 px-2 text-center text-gray-900">
                        {item.quantity}
                      </td>
                      <td className="py-4 px-2 text-right font-medium text-gray-900">
                        {formatCurrency(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Sous-total:</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.subtotal)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Frais de livraison:</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">TVA ({order.taxRate}%):</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.taxAmount)}
                </span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">
                    Total TTC:
                  </span>
                  <span className="text-xl font-bold text-gray-900">
                    {formatCurrency(order.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
              <h4 className="text-sm font-medium text-yellow-800 mb-2">
                Notes:
              </h4>
              <p className="text-sm text-yellow-700">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
