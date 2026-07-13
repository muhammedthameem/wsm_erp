// Type definitions for the wholesale management system
// These are documented here for reference

/*
Product type:
{
  id,
  name,
  code,
  category,
  brand,
  sku,
  barcode,
  image?,
  size?,
  color?,
  unit,
  purchasePrice,
  wholesalePrice,
  retailPrice,
  stock,
  minimumStock,
  description?,
  status: 'active' | 'inactive',
  createdAt: Date,
  updatedAt: Date,
}
*/

/*
Category type:
{
  id,
  name,
  description?,
  image?,
  status: 'active' | 'inactive',
}
*/

/*
Customer type:
{
  id,
  shopName,
  ownerName,
  mobile,
  whatsapp?,
  gstNumber?,
  address,
  city,
  district,
  email?,
  creditLimit,
  openingBalance,
  currentBalance,
  status: 'active' | 'inactive',
  createdAt: Date,
}
*/

/*
Invoice type:
{
  id,
  invoiceNumber,
  customerId,
  items: InvoiceItem[],
  subtotal,
  discount,
  tax,
  grandTotal,
  paidAmount,
  dueAmount,
  paymentType: 'cash' | 'credit' | 'check' | 'transfer',
  notes?,
  createdAt: Date,
  status: 'draft' | 'completed' | 'cancelled',
}
*/

/*
InvoiceItem type:
{
  productId,
  productName,
  quantity,
  unitPrice,
  discount?,
  total,
}
*/

/*
Transaction type:
{
  id,
  type: 'income' | 'expense' | 'cash' | 'bank',
  category,
  amount,
  description?,
  date: Date,
  status: 'completed' | 'pending',
}
*/

/*
DashboardStats type:
{
  totalProducts,
  totalCategories,
  totalCustomers,
  totalSales,
  todaysSales,
  monthlySales,
  pendingPayments,
  stockValue,
}
*/

export {};
