import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, DataTable, Modal } from '../../components';
import { Search, Edit, Plus, Trash2 } from 'lucide-react';
import { customersApi } from '../../services/resources';
import { useConfirm } from '../../context/ConfirmContext';

const Customers = () => {
  const confirm = useConfirm();
  const [customers, setCustomers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  useEffect(() => { customersApi.list().then(setCustomers).catch(console.error); }, []);

  const filteredCustomers = customers.filter(cust =>
    cust.shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cust.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteCustomer = async (id) => {
    const isConfirmed = await confirm({
      title: 'Delete Customer',
      message: 'Are you sure you want to delete this customer? This action cannot be undone.',
      confirmText: 'Delete',
      type: 'danger',
    });
    
    if (isConfirmed) {
      customersApi.remove(id).then(() => setCustomers(customers.filter(cust => cust._id !== id)));
    }
  };

  const columns = [
    {
      key: 'shopName',
      label: 'Shop Name',
      render: (value) => <span className="font-semibold text-gray-900 dark:text-white">{value}</span>,
    },
    {
      key: 'ownerName',
      label: 'Owner Name',
    },
    {
      key: 'mobile',
      label: 'Mobile',
    },
    {
      key: 'city',
      label: 'City',
    },
    {
      key: 'balance',
      label: 'Outstanding',
      render: (value) => (
        <span className={`font-semibold ${value > 0 ? 'text-red-600' : 'text-green-600'}`}>
          ₹{value.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          value === 'active'
            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
        }`}>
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Customers</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage retail shop customers</p>
            </div>
            <Button variant="primary" size="lg" icon={<Plus size={20} />} onClick={() => setShowModal(true)}>
              Add Customer
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            type="text"
            placeholder="Search by shop name or owner..."
            icon={<Search size={20} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable
              columns={columns}
              data={filteredCustomers}
              actions={(customer) => (
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Edit size={16} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteCustomer(customer._id)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} className="text-red-600" />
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

export default Customers;
