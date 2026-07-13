import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, DataTable, Modal } from '../../components';
import { Search, Edit, Plus, Trash2 } from 'lucide-react';
import { categoriesApi } from '../../services/resources';
import { useConfirm } from '../../context/ConfirmContext';

const Categories = () => {
  const confirm = useConfirm();
  const [categories, setCategories] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [description, setDescription] = useState('');
  useEffect(() => { categoriesApi.list().then(setCategories).catch(console.error); }, []);

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      categoriesApi.create({ name: newCategory, description }).then(category => setCategories([...categories, category]));
      setNewCategory('');
      setShowModal(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    const isConfirmed = await confirm({
      title: 'Delete Category',
      message: 'Are you sure you want to delete this category? This action cannot be undone.',
      confirmText: 'Delete',
      type: 'danger',
    });
    
    if (isConfirmed) {
      categoriesApi.remove(id).then(() => setCategories(categories.filter(cat => cat._id !== id)));
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Category Name',
      render: (value) => <span className="font-semibold text-gray-900 dark:text-white">{value}</span>,
    },
    {
      key: 'description',
      label: 'Description',
    },
    {
      key: 'productCount',
      label: 'Products',
      render: (value) => (
        <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-semibold">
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Categories</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage product categories</p>
            </div>
            <Button variant="primary" size="lg" icon={<Plus size={20} />} onClick={() => setShowModal(true)}>
              Add Category
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            type="text"
            placeholder="Search categories..."
            icon={<Search size={20} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable
              columns={columns}
              data={filteredCategories}
              actions={(cat) => (
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Edit size={16} className="text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(cat._id)}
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
        onClose={() => {
          setShowModal(false);
          setNewCategory('');
        }}
        title="Add New Category"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddCategory}>
              Add Category
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Category Name"
            placeholder="Enter category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <Input
            label="Description"
            placeholder="Enter category description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </Modal>
    </MainLayout>
  );
};

export default Categories;
