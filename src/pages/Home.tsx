import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { sampleOrders } from '../data/orders';
import { sampleInvoices } from '../data/invoices';
import { products } from '../data/products';
import { sampleCart, getCartItemCount } from '../data/cart';
import {
  TrendingUp,
  Users,
  Package,
  ShoppingCart,
  FileText,
  ClipboardList,
  DollarSign,
  ArrowUpRight,
  Activity,
  Calendar,
  Bell,
  Star
} from 'lucide-react';

export default function Home() {
  // Calculate dashboard statistics
  const stats = useMemo(() => {
    const totalOrders = sampleOrders.length;
    const deliveredOrders = sampleOrders.filter(o => o.status === 'delivered').length;
    const pendingOrders = sampleOrders.filter(o => o.status === 'pending').length;

    const totalRevenue = sampleOrders
      .filter(order => order.paymentStatus === 'paid')
      .reduce((sum, order) => sum + order.total, 0);

    const totalInvoices = sampleInvoices.length;
    const paidInvoices = sampleInvoices.filter(inv => inv.status === 'paid').length;
    const overdueInvoices = sampleInvoices.filter(inv => inv.status === 'overdue').length;

    const totalProducts = products.length;
    const cartItems = getCartItemCount(sampleCart);

    const recentOrders = sampleOrders
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    const recentInvoices = sampleInvoices
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    // Calculate monthly growth (mock data for demonstration)
    const monthlyGrowth = 12.5;
    const newCustomersThisMonth = 8;

    return {
      totalOrders,
      deliveredOrders,
      pendingOrders,
      totalRevenue,
      totalInvoices,
      paidInvoices,
      overdueInvoices,
      totalProducts,
      cartItems,
      recentOrders,
      recentInvoices,
      monthlyGrowth,
      newCustomersThisMonth
    };
  }, []);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getOrderStatusColor = (status: string): string => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      case 'preparing': return 'text-orange-600 bg-orange-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getInvoiceStatusColor = (status: string): string => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-100';
      case 'sent': return 'text-blue-600 bg-blue-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const quickActions = [
    { name: 'Nouvelle commande', href: '/commandes', icon: ClipboardList, color: 'bg-blue-500' },
    { name: 'Nouvelle facture', href: '/factures', icon: FileText, color: 'bg-green-500' },
    { name: 'Ajouter produit', href: '/produits', icon: Package, color: 'bg-purple-500' },
    { name: 'Voir panier', href: '/panier', icon: ShoppingCart, color: 'bg-orange-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
              <p className="mt-2 text-gray-600">
                Bienvenue sur votre espace de gestion - Olives du Maroc
              </p>
            </div>
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-500">
              <Calendar size={16} />
              <span>{new Date().toLocaleDateString('fr-FR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Chiffre d'affaires</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp size={16} className="text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+{stats.monthlyGrowth}%</span>
                  <span className="text-sm text-gray-500 ml-1">ce mois</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-green-50">
                <DollarSign size={24} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Commandes totales</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-blue-600">{stats.deliveredOrders} livrées</span>
                  <span className="text-sm text-gray-500 ml-2">{stats.pendingOrders} en attente</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-blue-50">
                <ClipboardList size={24} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Factures</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalInvoices}</p>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-green-600">{stats.paidInvoices} payées</span>
                  <span className="text-sm text-red-600 ml-2">{stats.overdueInvoices} en retard</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-purple-50">
                <FileText size={24} className="text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Produits</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
                <div className="flex items-center mt-2">
                  <Users size={16} className="text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600">{stats.newCustomersThisMonth} nouveaux clients</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-orange-50">
                <Package size={24} className="text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow group"
                >
                  <div className={`p-3 rounded-full ${action.color} mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 text-center">{action.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
                <Link
                  to="/commandes"
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                >
                  Voir tout
                  <ArrowUpRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
            <div className="divide-y">
              {stats.recentOrders.map((order) => (
                <div key={order.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="font-medium text-gray-900">{order.orderNumber}</div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(order.status)}`}>
                        {order.status === 'delivered' ? 'Livrée' :
                         order.status === 'shipped' ? 'Expédiée' :
                         order.status === 'preparing' ? 'En préparation' :
                         order.status === 'pending' ? 'En attente' : 'Annulée'}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(order.total)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{order.customerName}</span>
                    <span>{formatDate(order.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Factures récentes</h3>
                <Link
                  to="/factures"
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                >
                  Voir tout
                  <ArrowUpRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
            <div className="divide-y">
              {stats.recentInvoices.map((invoice) => (
                <div key={invoice.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="font-medium text-gray-900">{invoice.invoiceNumber}</div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getInvoiceStatusColor(invoice.status)}`}>
                        {invoice.status === 'paid' ? 'Payée' :
                         invoice.status === 'sent' ? 'Envoyée' :
                         invoice.status === 'overdue' ? 'En retard' : 'Brouillon'}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(invoice.total)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{invoice.clientName}</span>
                    <span>{formatDate(invoice.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section - Performance & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Performance Chart Placeholder */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Performance mensuelle</h3>
              <Activity size={20} className="text-gray-400" />
            </div>
            <div className="h-48 flex items-center justify-center text-gray-500 bg-gray-50 rounded-lg">
              <div className="text-center">
                <Activity size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Graphique des performances</p>
                <p className="text-sm">Intégration avec bibliothèque de graphiques</p>
              </div>
            </div>
          </div>

          {/* Notifications & Alerts */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              <Bell size={20} className="text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                <div className="p-1 bg-yellow-200 rounded-full">
                  <Bell size={12} className="text-yellow-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {stats.overdueInvoices} facture{stats.overdueInvoices > 1 ? 's' : ''} en retard
                  </p>
                  <p className="text-xs text-gray-600">Nécessite une attention</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="p-1 bg-blue-200 rounded-full">
                  <Package size={12} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {stats.pendingOrders} nouvelle{stats.pendingOrders > 1 ? 's' : ''} commande{stats.pendingOrders > 1 ? 's' : ''}
                  </p>
                  <p className="text-xs text-gray-600">À traiter</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="p-1 bg-green-200 rounded-full">
                  <Star size={12} className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Objectif mensuel atteint
                  </p>
                  <p className="text-xs text-gray-600">Félicitations!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
