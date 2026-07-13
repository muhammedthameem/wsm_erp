import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, DataTable, Modal } from '../../components';
import { Search, Edit, Plus, Trash2 } from 'lucide-react';
import { customersApi } from '../../services/resources';
import { useConfirm } from '../../context/ConfirmContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Customers = () => {
  const confirm = useConfirm();
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCustomer, setEditingCustomer] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => { 
    fetchCustomers(); 
  }, []);

  const fetchCustomers = () => {
    customersApi.list().then(setCustomers).catch(console.error);
  };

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
      customersApi.remove(id)
        .then(() => {
          setCustomers(customers.filter(cust => cust._id !== id));
          toast.success('Customer deleted successfully');
        })
        .catch(() => toast.error('Failed to delete customer'));
    }
  };

  const handleEditClick = (customer) => {
    setEditingCustomer(customer);
    reset({
      shopName: customer.shopName,
      ownerName: customer.ownerName,
      mobile: customer.mobile,
      city: customer.city,
      creditLimit: customer.creditLimit,
      status: customer.status,
    });
    setShowModal(true);
  };

  const handleAddClick = () => {
    setEditingCustomer(null);
    reset({
      shopName: '',
      ownerName: '',
      mobile: '',
      city: '',
      creditLimit: 0,
      status: 'active',
    });
    setShowModal(true);
  };

  const onSubmit = async (data) => {
    try {
      if (editingCustomer) {
        await customersApi.update(editingCustomer._id, data);
        toast.success('Customer updated successfully');
      } else {
        await customersApi.create(data);
        toast.success('Customer added successfully');
      }
      setShowModal(false);
      fetchCustomers();
    } catch (error) {
      toast.error(editingCustomer ? 'Failed to update customer' : 'Failed to add customer');
      console.error(error);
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
          â‚¹{value.toLocaleString()}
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
            <Button variant="primary" size="lg" icon={<Plus size={20} />} onClick={handleAddClick}>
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
                  <button onClick={() => handleEditClick(customer)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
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

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCustomer ? "Edit Customer" : "Add Customer"}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Shop Name"
              placeholder="Enter shop name"
              error={errors.shopName?.message}
              {...register('shopName', { required: 'Shop name is required' })}
            />
            <Input
              label="Owner Name"
              placeholder="Enter owner name"
              error={errors.ownerName?.message}
              {...register('ownerName', { required: 'Owner name is required' })}
            />
            <Input
              label="Mobile Number"
              placeholder="Enter mobile number"
              {...register('mobile')}
            />
            <Input
              label="City"
              placeholder="Enter city"
              {...register('city')}
            />
            <Input
              label="Credit Limit"
              type="number"
              placeholder="0"
              {...register('creditLimit', { valueAsNumber: true })}
            />
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
              <select
                className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none transition-colors duration-200"
                {...register('status')}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary">{editingCustomer ? 'Update' : 'Save'}</Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
};

export default Customers;
