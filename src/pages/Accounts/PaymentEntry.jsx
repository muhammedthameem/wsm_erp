import React from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, DataTable } from '../../components';
import { Search, Plus } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const PaymentEntry = () => {
  const [payments, setPayments] = React.useState([
    {
      id: '1',
      invoiceNumber: 'INV-202401001',
      customerName: 'ABC Retail',
      amount: 25000,
      paymentDate: new Date(),
      paymentMethod: 'cash',
    },
    {
      id: '2',
      invoiceNumber: 'INV-202401002',
      customerName: 'XYZ Store',
      amount: 10000,
      paymentDate: new Date(),
      paymentMethod: 'transfer',
    },
  ]);

  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredPayments = payments.filter(p =>
    p.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: 'invoiceNumber',
      label: 'Invoice #',
      render: (value) => <span className="font-semibold text-primary-600">{value}</span>,
    },
    {
      key: 'customerName',
      label: 'Customer',
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
    {
      key: 'paymentDate',
      label: 'Date',
      render: (value) => formatDate(value),
    },
    {
      key: 'paymentMethod',
      label: 'Method',
      render: (value) => (
        <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
          {value}
        </span>
      ),
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payment Entry</h1>
              <p className="text-gray-600 dark:text-gray-400">Record customer payments</p>
            </div>
            <Button variant="primary" size="lg" icon={<Plus size={20} />}>
              Record Payment
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            type="text"
            placeholder="Search by invoice or customer..."
            icon={<Search size={20} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable columns={columns} data={filteredPayments} />
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default PaymentEntry;
