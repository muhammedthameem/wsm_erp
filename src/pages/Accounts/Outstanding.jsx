import React from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, Badge, DataTable } from '../../components';
import { Search, Plus, Download } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const Outstanding = () => {
  const [outstandingList, setOutstandingList] = React.useState([
    {
      id: '1',
      customerName: 'ABC Retail',
      invoiceNumber: 'INV-202401001',
      amount: 15000,
      dueDate: new Date('2024-02-01'),
      daysOverdue: 8,
      paymentHistory: 2,
    },
    {
      id: '2',
      customerName: 'XYZ Store',
      invoiceNumber: 'INV-202401002',
      amount: 25000,
      dueDate: new Date('2024-02-15'),
      daysOverdue: 0,
      paymentHistory: 1,
    },
  ]);

  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredOutstanding = outstandingList.filter(o =>
    o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalOutstanding = filteredOutstanding.reduce((sum, o) => sum + o.amount, 0);

  const columns = [
    {
      key: 'customerName',
      label: 'Customer',
      render: (value) => <span className="font-semibold text-gray-900 dark:text-white">{value}</span>,
    },
    {
      key: 'invoiceNumber',
      label: 'Invoice #',
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      render: (value) => formatDate(value),
    },
    {
      key: 'daysOverdue',
      label: 'Days Overdue',
      render: (value) => (
        <Badge variant={value > 0 ? 'danger' : 'success'}>
          {value > 0 ? `${value} days` : 'On Time'}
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Outstanding Balance</h1>
              <p className="text-gray-600 dark:text-gray-400">Track pending customer payments</p>
            </div>
            <Button variant="primary" size="lg" icon={<Download size={20} />}>
              Export Report
            </Button>
          </div>
        </motion.div>

        {/* Summary Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-3 gap-6">
          <Card>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Total Outstanding</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{formatCurrency(totalOutstanding)}</p>
          </Card>
          <Card>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Total Customers</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{filteredOutstanding.length}</p>
          </Card>
          <Card>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Overdue Invoices</p>
            <p className="text-3xl font-bold text-red-600 mt-2">
              {filteredOutstanding.filter(o => o.daysOverdue > 0).length}
            </p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            type="text"
            placeholder="Search customers..."
            icon={<Search size={20} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable columns={columns} data={filteredOutstanding} />
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Outstanding;
