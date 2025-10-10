import { Invoice, getInvoiceStatusColor, getInvoiceStatusLabel } from '../../data/invoices';
import { Calendar, User, Mail, MapPin, Eye, Edit, Trash2 } from 'lucide-react';

interface InvoiceCardProps {
  invoice: Invoice;
  onView?: (invoice: Invoice) => void;
  onEdit?: (invoice: Invoice) => void;
  onDelete?: (invoice: Invoice) => void;
}

export default function InvoiceCard({ invoice, onView, onEdit, onDelete }: InvoiceCardProps) {
  // const formatCurrency = (amount: number): string => {
  //   return new Intl.NumberFormat('fr-MA', {
  //     style: 'currency',
  //     currency: 'MAD',
  //   }).format(amount);
  // };
const formatCurrency=(amount:number):string=>{
    return new Intl.NumberFormat('fr-MA',{ // Javascript international api Intl 'fr-ma' mean frensh language morrocan use'
      style:'currency',
      currency:'MAD'
    }).format(amount)
}

// this function take date string and return like 2025-10-09T12:00:00Z and return nicely formatted date in frensh 09/10/2025
const formatDate=(dateString:string):string =>{
  return new Date(dateString).toLocaleDateString('fr-FR',{
    day:'2-digit',
    month:'2-digit',
    year:'numeric'
  })
}
  const isOverdue = invoice.status === 'overdue';
  const isDraft = invoice.status === 'draft';

  return (
    <div className={`bg-white rounded-lg shadow-sm border transition-all hover:shadow-md ${
      isOverdue ? 'border-red-200':'border-gray-200'
    }`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-gray-900">
              {invoice.invoiceNumber}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getInvoiceStatusColor(invoice.status)}`}>
              {getInvoiceStatusLabel(invoice.status)}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {onView && (
              <button
                onClick={() => onView(invoice)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Voir la facture"
              >
                <Eye size={16} />
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(invoice)}
                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Modifier la facture"
              >
                <Edit size={16} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(invoice)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Supprimer la facture"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Client Info */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <User size={16} className="text-gray-400" />
            <span className="font-medium text-gray-900">{invoice.clientName}</span>
          </div>
          <div className="flex items-center space-x-2 mb-2">
            <Mail size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">{invoice.clientEmail}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">{invoice.clientAddress}</span>
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar size={16} className="text-gray-400" />
            <span className="text-gray-600">
              Créée: {formatDate(invoice.date)}
            </span>
          </div>
          <div className={`flex items-center space-x-2 ${
            isOverdue ? 'text-red-600' : 'text-gray-600'
          }`}>
            <Calendar size={16} className={isOverdue ? 'text-red-400' : 'text-gray-400'} />
            <span>
              Échéance: {formatDate(invoice.dueDate)}
            </span>
          </div>
        </div>

        {/* Items Preview */}
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">
            {invoice.items.length} article{invoice.items.length > 1 ? 's' : ''}
          </div>
          <div className="space-y-1">
            {invoice.items.slice(0, 2).map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate mr-2">
                  {item.product.name} x{item.quantity}
                </span>
                <span className="text-gray-900 font-medium">
                  {formatCurrency(item.total)}
                </span>
              </div>
            ))}
            {invoice.items.length > 2 && (
              <div className="text-xs text-gray-500 italic">
                +{invoice.items.length - 2} autre{invoice.items.length - 2 > 1 ? 's' : ''} article{invoice.items.length - 2 > 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>

        {/* Total */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Total TTC:</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(invoice.total)}
            </span>
          </div>
          {invoice.notes && (
            <div className="mt-2 text-xs text-gray-500 italic">
              {invoice.notes}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {isDraft ? 'Brouillon non envoyé' : `Mise à jour: ${formatDate(invoice.date)}`}
          </div>
          <div className="flex space-x-2">
            {isDraft && (
              <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors">
                Envoyer
              </button>
            )}
            {invoice.status === 'sent' && (
              <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition-colors">
                Marquer payée
              </button>
            )}
            {isOverdue && (
              <button className="px-3 py-1 bg-yellow-600 text-white text-xs rounded-md hover:bg-yellow-700 transition-colors">
                Relancer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
