import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, DataTable, Badge } from '../../components';
import { Download, Printer, Search } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([
    {
      id: '1',
      invoiceNumber: 'INV-202401001',
      customerName: 'ABC Retail',
      amount: 25000,
      paidAmount: 25000,
      dueAmount: 0,
      date: new Date('2024-01-15'),
      status: 'completed',
    },
    {
      id: '2',
      invoiceNumber: 'INV-202401002',
      customerName: 'XYZ Store',
      amount: 15000,
      paidAmount: 10000,
      dueAmount: 5000,
      date: new Date('2024-01-20'),
      status: 'pending',
    },
    {
      id: '3',
      invoiceNumber: 'INV-202401003',
      customerName: 'PQR Mart',
      amount: 32000,
      paidAmount: 0,
      dueAmount: 32000,
      date: new Date('2023-12-25'),
      status: 'overdue',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = invoices.filter(inv =>
    inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: 'invoiceNumber',
      label: 'Invoice #',
      render: (value) => <span className="font-semibold text-primary-600 dark:text-primary-400">{value}</span>,
    },
    {
      key: 'customerName',
      label: 'Customer',
      render: (value) => <span className="font-semibold text-gray-900 dark:text-white">{value}</span>,
    },
    {
      key: 'date',
      label: 'Date',
      render: (value) => formatDate(value),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
    {
      key: 'dueAmount',
      label: 'Due',
      render: (value) => (
        <span className={`font-semibold ${value > 0 ? 'text-red-600' : 'text-green-600'}`}>
          {formatCurrency(value)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge variant={value === 'completed' ? 'success' : value === 'pending' ? 'warning' : 'danger'}>
          {value}
        </Badge>
      ),
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Invoices</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage sales invoices</p>
            </div>
            <Button variant="primary" size="lg">
              Create Invoice
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            type="text"
            placeholder="Search by invoice number or customer..."
            icon={<Search size={20} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable
              columns={columns}
              data={filteredInvoices}
              actions={(invoice) => (
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Printer size={16} className="text-blue-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Download size={16} className="text-green-600" />
                  </button>
                </div>
              )}
            />
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default InvoiceList;
