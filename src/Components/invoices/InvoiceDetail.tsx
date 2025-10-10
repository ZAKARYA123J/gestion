import React from 'react';
import { Invoice, getInvoiceStatusColor, getInvoiceStatusLabel } from '../../data/invoices';
import { X, Calendar, User, Mail, MapPin, Download, Send, Edit, Trash2 } from 'lucide-react';

interface InvoiceDetailProps {
  invoice: Invoice | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (invoice: Invoice) => void;
  onDelete?: (invoice: Invoice) => void;
  onDownload?: (invoice: Invoice) => void;
  onSend?: (invoice: Invoice) => void;
}

export default function InvoiceDetail({
  invoice,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onDownload,
  onSend
}: InvoiceDetailProps) {
  if (!isOpen || !invoice) return null;

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const isOverdue = invoice.status === 'overdue';
  const isDraft = invoice.status === 'draft';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold text-gray-900">
              {invoice.invoiceNumber}
            </h2>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getInvoiceStatusColor(invoice.status)}`}>
              {getInvoiceStatusLabel(invoice.status)}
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
          {/* Invoice Info and Actions */}
          <div className="flex flex-col lg:flex-row justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <div className="flex items-center space-x-4 mb-2">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Créée: {formatDate(invoice.date)}
                  </span>
                </div>
                <div className={`flex items-center space-x-2 ${
                  isOverdue ? 'text-red-600' : 'text-gray-600'
                }`}>
                  <Calendar size={16} className={isOverdue ? 'text-red-400' : 'text-gray-400'} />
                  <span className="text-sm">
                    Échéance: {formatDate(invoice.dueDate)}
                  </span>
                </div>
              </div>
              {isOverdue && (
                <div className="text-red-600 text-sm font-medium">
                  ⚠️ Facture en retard de paiement
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {onDownload && (
                <button
                  onClick={() => onDownload(invoice)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <Download size={16} />
                  <span>Télécharger</span>
                </button>
              )}
              {onSend && (isDraft || invoice.status === 'sent') && (
                <button
                  onClick={() => onSend(invoice)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Send size={16} />
                  <span>{isDraft ? 'Envoyer' : 'Renvoyer'}</span>
                </button>
              )}
              {onEdit && (
                <button
                  onClick={() => onEdit(invoice)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Edit size={16} />
                  <span>Modifier</span>
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(invoice)}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Trash2 size={16} />
                  <span>Supprimer</span>
                </button>
              )}
            </div>
          </div>

          {/* Client Information */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations client</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <User size={18} className="text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">{invoice.clientName}</div>
                  <div className="text-sm text-gray-600">Nom du client</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">{invoice.clientEmail}</div>
                  <div className="text-sm text-gray-600">Adresse email</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 md:col-span-2">
                <MapPin size={18} className="text-gray-400 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">{invoice.clientAddress}</div>
                  <div className="text-sm text-gray-600">Adresse de facturation</div>
                </div>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Articles facturés</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Article</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Catégorie</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-700">Prix unitaire</th>
                    <th className="text-center py-3 px-2 font-medium text-gray-700">Quantité</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-700">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-4 px-2">
                        <div className="font-medium text-gray-900">{item.product.name}</div>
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
                <span className="font-medium text-gray-900">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">TVA ({invoice.taxRate}%):</span>
                <span className="font-medium text-gray-900">{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Total TTC:</span>
                  <span className="text-xl font-bold text-gray-900">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
              <h4 className="text-sm font-medium text-yellow-800 mb-2">Notes:</h4>
              <p className="text-sm text-yellow-700">{invoice.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
