import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, Modal } from '../../components';
import { ArrowLeft, Image } from 'lucide-react';
import { productsApi } from '../../services/resources';

const AddProduct = () => {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const { code, wholesalePrice, retailPrice, category, ...product } = data;
    await productsApi.create({
      ...product,
      sku: code,
      sellingPrice: wholesalePrice,
    });
    navigate('/inventory/products');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/inventory/products')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Product</h1>
              <p className="text-gray-600 dark:text-gray-400">Create a new product in your inventory</p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Basic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Product Name"
                  placeholder="Enter product name"
                  error={errors.name?.message}
                  {...register('name', { required: 'Product name is required' })}
                />
                <Input
                  label="Product Code"
                  placeholder="PRD-001"
                  error={errors.code?.message}
                  {...register('code', { required: 'Product code is required' })}
                />
                <Input
                  label="Barcode"
                  placeholder="1234567890123"
                  error={errors.barcode?.message}
                  {...register('barcode')}
                />
                <Input
                  label="Brand"
                  placeholder="Brand name"
                  error={errors.brand?.message}
                  {...register('brand')}
                />
                <Input
                  label="Category"
                  placeholder="Select category"
                  error={errors.category?.message}
                  {...register('category', { required: 'Category is required' })}
                />
                <Input
                  label="Unit"
                  placeholder="Piece, Box, etc."
                  error={errors.unit?.message}
                  {...register('unit', { required: 'Unit is required' })}
                />
              </div>
            </Card>
          </motion.div>

          {/* Variants */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Variants</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Size"
                  placeholder="S, M, L, XL"
                  {...register('size')}
                />
                <Input
                  label="Color"
                  placeholder="Red, Blue, Green"
                  {...register('color')}
                />
              </div>
            </Card>
          </motion.div>

          {/* Pricing */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Pricing</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Purchase Price"
                  type="number"
                  placeholder="0.00"
                  error={errors.purchasePrice?.message}
                  {...register('purchasePrice', {
                    required: 'Purchase price is required',
                    valueAsNumber: true,
                  })}
                />
                <Input
                  label="Wholesale Price"
                  type="number"
                  placeholder="0.00"
                  error={errors.wholesalePrice?.message}
                  {...register('wholesalePrice', {
                    required: 'Wholesale price is required',
                    valueAsNumber: true,
                  })}
                />
                <Input
                  label="Retail Price"
                  type="number"
                  placeholder="0.00"
                  error={errors.retailPrice?.message}
                  {...register('retailPrice', {
                    required: 'Retail price is required',
                    valueAsNumber: true,
                  })}
                />
              </div>
            </Card>
          </motion.div>

          {/* Stock */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Stock Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Initial Stock"
                  type="number"
                  placeholder="0"
                  error={errors.stock?.message}
                  {...register('stock', {
                    required: 'Stock is required',
                    valueAsNumber: true,
                  })}
                />
                <Input
                  label="Minimum Stock Level"
                  type="number"
                  placeholder="0"
                  error={errors.minimumStock?.message}
                  {...register('minimumStock', {
                    valueAsNumber: true,
                  })}
                />
              </div>
            </Card>
          </motion.div>

          {/* Description & Image */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Additional Details</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Enter product description..."
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none transition-colors resize-none"
                  rows={4}
                  {...register('description')}
                />
              </div>

              {/* Image Upload */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Product Image
                </label>
                <div className="flex gap-4">
                  {imagePreview && (
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border-2 border-indigo-500">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <label className="flex items-center justify-center w-32 h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
                    <Image size={32} className="text-gray-400" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4"
          >
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate('/inventory/products')}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Product
            </Button>
          </motion.div>
        </form>
      </div>
    </MainLayout>
  );
};

export default AddProduct;
