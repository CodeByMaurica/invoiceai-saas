export interface User {
  id: number;
  name: string;
  email: string;
}

export interface DashboardStats {
  totalClients: number;
  totalInvoices: number;
  totalRevenue: number;
  pendingRevenue: number;
  paidInvoices: number;
  pendingInvoices: number;
  averageInvoiceAmount: number;
}

export interface Client {
  id: number;
  user_id: number;
  name: string;
  email?: string;
  company?: string;
  phone?: string;
  created_at: string;
}

export interface Invoice {
  id: number;
  user_id: number;
  client_id: number;
  client_name?: string;
  invoice_number: string;
  description: string;
  amount: string | number;
  status: "Pending" | "Paid" | "Overdue";
  created_at: string;
}

export interface ActivityResponse {
  recentClients: Client[];
  recentInvoices: Invoice[];
}