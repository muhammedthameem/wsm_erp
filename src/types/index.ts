export interface Product {
  id: string;
  name: string;
  code: string;
  category: string;
  brand: string;
  sku: string;
  barcode: string;
  image?: string;
  size?: string;
  color?: string;
  unit: string;
  purchasePrice: number;
  wholesalePrice: number;
  retailPrice: number;
  stock: number;
  minimumStock: number;
  description?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  status: 'active' | 'inactive';
}

export interface Customer {
  id: string;
  shopName: string;
  ownerName: string;
  mobile: string;
  whatsapp?: string;
  gstNumber?: string;
  address: string;
  city: string;
  district: string;
  email?: string;
  creditLimit: number;
  openingBalance: number;
  currentBalance: number;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  grandTotal: number;
  paidAmount: number;
  dueAmount: number;
  paymentType: 'cash' | 'credit' | 'check' | 'transfer';
  notes?: string;
  createdAt: Date;
  status: 'draft' | 'completed' | 'cancelled';
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount?: number;
  total: number;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'cash' | 'bank';
  category: string;
  amount: number;
  description?: string;
  date: Date;
  status: 'completed' | 'pending';
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalCustomers: number;
  totalSales: number;
  todaysSales: number;
  monthlySales: number;
  pendingPayments: number;
  stockValue: number;
}
