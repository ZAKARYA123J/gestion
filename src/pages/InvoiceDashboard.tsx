import { useMemo } from "react";
import { Invoice } from "../data/invoices";
import InvoiceStatsCard from "../Components/invoices/InvoiceStatsCard";
import InvoiceCard from "../Components/invoices/InvoiceCard";
import InvoiceDetail from "../Components/invoices/InvoiceDetail";
import { useInvoiceStore } from "../store/useInvoiceStore";
import InvoiceFilters, {
} from "../Components/invoices/InvoiceFilters";
import {
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";

export default function InvoiceDashboard() {
  // const [invoices] = useState<Invoice[]>(sampleInvoices);
  // const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  // const [isDetailOpen, setIsDetailOpen] = useState(false);
  // const [searchTerm, setSearchTerm] = useState("");
  const {
    invoices,
    selectedInvoice,
    isDetailOpen,
    searchTerm,
    filters,
    setSelectedInvoice,
    setIsDetailOpen,
    setSearchTerm,
    setFilters,
  } = useInvoiceStore();
  // const [filters, setFilters] = useState<FilterState>({
  //   status: "all",
  //   dateFrom: "",
  //   dateTo: "",
  //   clientName: "",
  //   minAmount: "",
  //   maxAmount: "",
  // });

  // Filter and search logic
  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
          invoice.invoiceNumber.toLowerCase().includes(searchLower) ||
          invoice.clientName.toLowerCase().includes(searchLower) ||
          invoice.clientEmail.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.status !== "all" && invoice.status !== filters.status) {
        return false;
      }

      // Client name filter
      if (
        filters.clientName &&
        !invoice.clientName
          .toLowerCase()
          .includes(filters.clientName.toLowerCase())
      ) {
        return false;
      }

      // Date filters
      if (filters.dateFrom) {
        const invoiceDate = new Date(invoice.date);
        const fromDate = new Date(filters.dateFrom);
        if (invoiceDate < fromDate) return false;
      }

      if (filters.dateTo) {
        const invoiceDate = new Date(invoice.date);
        const toDate = new Date(filters.dateTo);
        if (invoiceDate > toDate) return false;
      }

      // Amount filters
      if (filters.minAmount) {
        const minAmount = parseFloat(filters.minAmount);
        if (invoice.total < minAmount) return false;
      }

      if (filters.maxAmount) {
        const maxAmount = parseFloat(filters.maxAmount);
        if (invoice.total > maxAmount) return false;
      }

      return true;
    });
  }, [invoices, searchTerm, filters]);

  //calculations
  const stats = useMemo(() => {
    const totalInvoices = invoices.length;
    const totalAmount = invoices.reduce(
      (sum, invoice) => sum + invoice.total,
      0,
    );
    const paidInvoices = invoices.filter((inv) => inv.status === "paid");
    const paidAmount = paidInvoices.reduce(
      (sum, invoice) => sum + invoice.total,
      0,
    );
    const overdueInvoices = invoices.filter((inv) => inv.status === "overdue");
    const overdueAmount = overdueInvoices.reduce(
      (sum, invoice) => sum + invoice.total,
      0,
    );
    const draftInvoices = invoices.filter((inv) => inv.status === "draft");
    const sentInvoices = invoices.filter((inv) => inv.status === "sent");
    const uniqueClients = new Set(invoices.map((inv) => inv.clientName)).size;

    return {
      totalInvoices,
      totalAmount,
      paidAmount,
      overdueAmount,
      paidCount: paidInvoices.length,
      overdueCount: overdueInvoices.length,
      draftCount: draftInvoices.length,
      sentCount: sentInvoices.length,
      uniqueClients,
      averageInvoiceValue: totalInvoices > 0 ? totalAmount / totalInvoices : 0,
    };
  }, [invoices]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDetailOpen(true);
  };

  const handleEditInvoice = (invoice: Invoice) => {
    // TODO: Implement edit functionality
    console.log("Edit invoice:", invoice.invoiceNumber);
    alert(
      `Fonctionnalité d'édition à implémenter pour ${invoice.invoiceNumber}`,
    );
  };

  const handleDeleteInvoice = (invoice: Invoice) => {
    // TODO: Implement delete functionality
    if (
      window.confirm(
        `Êtes-vous sûr de vouloir supprimer la facture ${invoice.invoiceNumber} ?`,
      )
    ) {
      console.log("Delete invoice:", invoice.invoiceNumber);
      alert(
        `Fonctionnalité de suppression à implémenter pour ${invoice.invoiceNumber}`,
      );
    }
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    // TODO: Implement PDF download
    console.log("Download invoice:", invoice.invoiceNumber);
    alert(`Téléchargement PDF à implémenter pour ${invoice.invoiceNumber}`);
  };

  const handleSendInvoice = (invoice: Invoice) => {
    // TODO: Implement email sending
    console.log("Send invoice:", invoice.invoiceNumber);
    alert(`Envoi par email à implémenter pour ${invoice.invoiceNumber}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Tableau de bord - Factures
            </h1>
            <p className="text-gray-600">
              Gérez vos factures et suivez vos paiements
            </p>
          </div>
          <button className="mt-4 sm:mt-0 flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            <span>Nouvelle facture</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InvoiceStatsCard
            title="Total des factures"
            value={stats.totalInvoices}
            icon={FileText}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <InvoiceStatsCard
            title="Chiffre d'affaires"
            value={formatCurrency(stats.totalAmount)}
            icon={DollarSign}
            color="green"
            trend={{ value: 8, isPositive: true }}
          />
          <InvoiceStatsCard
            title="En attente"
            value={`${stats.sentCount} (${formatCurrency(stats.totalAmount - stats.paidAmount - stats.overdueAmount)})`}
            icon={Clock}
            color="yellow"
          />
          <InvoiceStatsCard
            title="En retard"
            value={`${stats.overdueCount} (${formatCurrency(stats.overdueAmount)})`}
            icon={AlertTriangle}
            color="red"
          />
        </div>

        {/* Additional Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <InvoiceStatsCard
            title="Factures payées"
            value={`${stats.paidCount} (${formatCurrency(stats.paidAmount)})`}
            icon={CheckCircle}
            color="green"
          />
          <InvoiceStatsCard
            title="Clients actifs"
            value={stats.uniqueClients}
            icon={Users}
            color="purple"
          />
          <InvoiceStatsCard
            title="Valeur moyenne"
            value={formatCurrency(stats.averageInvoiceValue)}
            icon={TrendingUp}
            color="blue"
          />
        </div>

        {/* Filters */}
        <InvoiceFilters
          onFilterChange={setFilters}
          onSearchChange={setSearchTerm}
          totalInvoices={invoices.length}
          filteredInvoices={filteredInvoices.length}
        />

        {/* Invoice List */}
        <div className="space-y-4">
          {filteredInvoices.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucune facture trouvée
              </h3>
              <p className="text-gray-500">
                {searchTerm ||
                Object.values(filters).some((v) => v !== "" && v !== "all")
                  ? "Essayez de modifier vos critères de recherche"
                  : "Commencez par créer votre première facture"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredInvoices.map((invoice) => (
                <InvoiceCard
                  key={invoice.id}
                  invoice={invoice}
                  onView={handleViewInvoice}
                  onEdit={handleEditInvoice}
                  onDelete={handleDeleteInvoice}
                />
              ))}
            </div>
          )}
        </div>

        {/* Invoice Detail Modal */}
        <InvoiceDetail
          invoice={selectedInvoice}
          isOpen={isDetailOpen}
          onClose={() => {
            setIsDetailOpen(false);
            setSelectedInvoice(null);
          }}
          onEdit={handleEditInvoice}
          onDelete={handleDeleteInvoice}
          onDownload={handleDownloadInvoice}
          onSend={handleSendInvoice}
        />
      </div>
    </div>
  );
}
