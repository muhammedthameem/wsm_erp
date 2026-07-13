import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, Badge } from '../../components';
import { Plus, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('sales');

  const salesData = [
    { month: 'Jan', sales: 45000, target: 50000 },
    { month: 'Feb', sales: 52000, target: 50000 },
    { month: 'Mar', sales: 48000, target: 50000 },
    { month: 'Apr', sales: 61000, target: 55000 },
    { month: 'May', sales: 55000, target: 55000 },
    { month: 'Jun', sales: 67000, target: 60000 },
  ];

  const reports = [
    { label: 'Daily Sales', value: 'sales', icon: 'Ã°Å¸â€œÅ ' },
    { label: 'Customer Report', value: 'customer', icon: 'Ã°Å¸â€˜Â¥' },
    { label: 'Inventory Report', value: 'inventory', icon: 'Ã°Å¸â€œÂ¦' },
    { label: 'Profit Report', value: 'profit', icon: 'Ã°Å¸â€™Â°' },
    { label: 'Expense Report', value: 'expense', icon: 'Ã°Å¸â€™Â¸' },
    { label: 'Outstanding Report', value: 'outstanding', icon: 'Ã¢ÂÂ°' },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
              <p className="text-gray-600 dark:text-gray-400">Business analytics and insights</p>
            </div>
            <Button variant="primary" size="lg" icon={<Plus size={20} />}>
              Export Report
            </Button>
          </div>
        </motion.div>

        {/* Report Selection */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {reports.map((report) => (
              <motion.button
                key={report.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedReport(report.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                  selectedReport === report.value
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-400'
                }`}
              >
                <div className="text-2xl mb-2">{report.icon}</div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{report.label}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
          <Input label="From Date" type="date" className="flex-1" />
          <Input label="To Date" type="date" className="flex-1" />
          <Button className="mt-auto">Apply</Button>
        </motion.div>

        {/* Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Sales Performance</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.2)" />
                <XAxis stroke="rgba(100, 116, 139, 0.5)" />
                <YAxis stroke="rgba(100, 116, 139, 0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.8)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Bar dataKey="sales" fill="#6366f1" />
                <Bar dataKey="target" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Summary Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Sales', value: 'Ã¢â€šÂ¹3,45,000', change: '+15%' },
            { label: 'Total Customers', value: '580', change: '+8%' },
            { label: 'Avg Order Value', value: 'Ã¢â€šÂ¹5,950', change: '+5%' },
            { label: 'Conversion Rate', value: '42%', change: '+3%' },
          ].map((stat, index) => (
            <Card key={index}>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
              <p className="text-emerald-600 text-sm font-semibold mt-2">{stat.change}</p>
            </Card>
          ))}
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Reports;
