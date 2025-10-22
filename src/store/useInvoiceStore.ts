import { create } from "zustand";
import { Invoice, sampleInvoices } from "../data/invoices";
import { FilterState } from "../Components/invoices/InvoiceFilters";

interface InvoiceStore {
  invoices: Invoice[];
  selectedInvoice: Invoice | null;
  isDetailOpen: boolean;
  searchTerm: string;
  filters: FilterState;

  // Actions
  setSelectedInvoice: (invoice: Invoice | null) => void;
  setIsDetailOpen: (open: boolean) => void;
  setSearchTerm: (term: string) => void;
  setFilters: (filters: FilterState) => void;

  // CRUD
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
}

export const useInvoiceStore = create<InvoiceStore>((set) => ({
  invoices: sampleInvoices,
  selectedInvoice: null,
  isDetailOpen: false,
  searchTerm: "",
  filters: {
    status: "all",
    dateFrom: "",
    dateTo: "",
    clientName: "",
    minAmount: "",
    maxAmount: "",
  },

  // Actions
  setSelectedInvoice: (invoice) => set({ selectedInvoice: invoice }),
  setIsDetailOpen: (open) => set({ isDetailOpen: open }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setFilters: (filters) => set({ filters }),

  // CRUD
  addInvoice: (invoice) =>
    set((state) => ({ invoices: [...state.invoices, invoice] })),

  updateInvoice: (invoice) =>
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === invoice.id ? invoice : inv,
      ),
    })),

  deleteInvoice: (id:any) =>
    set((state) => ({
      invoices: state.invoices.filter((inv) => inv.id !== id),
    })),
}));
