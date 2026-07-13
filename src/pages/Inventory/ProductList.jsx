import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, Badge, DataTable, Pagination, Modal } from '../../components';
import { Download, Edit, Eye, Filter, Plus, Search, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { productsApi, categoriesApi } from '../../services/resources';
import { useConfirm } from '../../context/ConfirmContext';
import toast from 'react-hot-toast';

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const confirm = useConfirm();
  const navigate = useNavigate();
  const itemsPerPage = 10;

  useEffect(() => { 
    productsApi.list().then(setProducts).catch(console.error); 
    categoriesApi.list().then(setCategories).catch(console.error);
  }, []);
  const mockProducts = products.map(product => ({ ...product, id: product._id, category: product.category?.name || 'Uncategorized' }));

  const filteredProducts = mockProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? p.category === filterCategory : true;
    const matchesStatus = filterStatus ? p.status === filterStatus : true;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const columns = [
    {
      key: 'name',
      label: 'Product Name',
      render: (value) => <span className="font-semibold text-gray-900 dark:text-white">{value}</span>,
    },
    {
      key: 'category',
      label: 'Category',
      render: (value) => <Badge variant="primary">{value}</Badge>,
    },
    {
      key: 'sku',
      label: 'SKU',
    },
    {
      key: 'stock',
      label: 'Stock',
      render: (value) => (
        <span className={value < 20 ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}>
          {value}
        </span>
      ),
    },
    {
      key: 'sellingPrice',
      label: 'Price',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage your product inventory</p>
            </div>
            <Button variant="primary" size="lg" icon={<Plus size={20} />} onClick={() => navigate('/inventory/products/add')}>
              Add Product
            </Button>
          </div>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search by name or SKU..."
              icon={<Search size={20} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button
            variant="ghost"
            onClick={() => setShowFilters(!showFilters)}
            icon={<Filter size={20} />}
          >
            Filters
          </Button>
          <Button
            variant="ghost"
            icon={<Download size={20} />}
          >
            Export
          </Button>
        </motion.div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <select
                    className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none transition-colors duration-200"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select
                    className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none transition-colors duration-200"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <Input label="Price Range" placeholder="Min - Max" />
              </div>
              <div className="flex gap-2 mt-4">
                <Button size="sm" onClick={() => { setFilterCategory(''); setFilterStatus(''); }}>Reset Filters</Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Products Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <DataTable
              columns={columns}
              data={filteredProducts}
              onRowClick={(product) => {
                setSelectedProduct(product);
                setShowModal(true);
              }}
              actions={(product) => (
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/inventory/products/edit/${product._id || product.id}`, { state: { product } });
                    }}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Edit size={16} className="text-blue-600" />
                  </button>
                  <button onClick={async (e) => {
                    e.stopPropagation();
                    const isConfirmed = await confirm({
                      title: 'Delete Product',
                      message: 'Are you sure you want to delete this product? This action cannot be undone.',
                      confirmText: 'Delete',
                      type: 'danger',
                    });
                    if (isConfirmed) {
                      productsApi.remove(product._id || product.id).then(() => {
                        setProducts(items => items.filter(item => item._id !== (product._id || product.id)));
                        toast.success('Product deleted successfully');
                      }).catch(err => {
                        toast.error('Failed to delete product');
                        console.error(err);
                      });
                    }
                  }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              )}
            />
          </Card>
        </motion.div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredProducts.length / itemsPerPage)}
          onPageChange={setCurrentPage}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Product Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Product Details"
        size="lg"
      >
        {selectedProduct && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Product Name</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedProduct.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Category</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedProduct.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">SKU</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedProduct.sku}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Stock</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedProduct.stock}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Purchase Price</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{formatCurrency(selectedProduct.purchasePrice)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Selling Price</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{formatCurrency(selectedProduct.sellingPrice)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
};

export default ProductList;
