import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { MainLayout } from '../../layouts';
import { Card, Button, Input, Modal, CreatableSelectDropdown } from '../../components';
import { ArrowLeft, Image } from 'lucide-react';
import { productsApi, categoriesApi, colorsApi } from '../../services/resources';
import toast from 'react-hot-toast';

const AddProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const [imagePreview, setImagePreview] = useState(null);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [colorOptions, setColorOptions] = useState([]);
  
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const loadDropdownData = async () => {
      try {
        const [cats, cols] = await Promise.all([
          categoriesApi.list(),
          colorsApi.list()
        ]);
        setCategoryOptions(cats.map(c => ({ value: c._id, label: c.name })));
        setColorOptions(cols.map(c => ({ value: c._id, label: c.name })));
      } catch (err) {
        console.error('Failed to load dropdown data', err);
      }
    };
    loadDropdownData();
  }, []);

  const handleCreateCategory = async (inputValue) => {
    try {
      const newCat = await categoriesApi.create({ name: inputValue });
      const newOpt = { value: newCat._id, label: newCat.name };
      setCategoryOptions(prev => [...prev, newOpt]);
      return newOpt;
    } catch (err) {
      toast.error('Failed to create category');
      return null;
    }
  };

  const handleDeleteCategory = async (option) => {
    try {
      await categoriesApi.remove(option.value);
      setCategoryOptions(prev => prev.filter(c => c.value !== option.value));
      toast.success('Category deleted');
    } catch (err) {
      toast.error('Failed to delete category');
    }
  };

  const handleCreateColor = async (inputValue) => {
    try {
      const newCol = await colorsApi.create({ name: inputValue });
      const newOpt = { value: newCol._id, label: newCol.name };
      setColorOptions(prev => [...prev, newOpt]);
      return newOpt;
    } catch (err) {
      toast.error('Failed to create color');
      return null;
    }
  };

  const handleDeleteColor = async (option) => {
    try {
      await colorsApi.remove(option.value);
      setColorOptions(prev => prev.filter(c => c.value !== option.value));
      toast.success('Color deleted');
    } catch (err) {
      toast.error('Failed to delete color');
    }
  };

  useEffect(() => {
    if (id) {
      const loadProduct = (product) => {
        reset({
          name: product.name,
          code: product.sku,
          barcode: product.barcode,
          brand: product.brand,
          category: product.category?._id || product.category?.name || product.category,
          unit: product.unit,
          size: product.size,
          color: product.color,
          purchasePrice: product.purchasePrice,
          wholesalePrice: product.sellingPrice,
          retailPrice: product.retailPrice,
          stock: product.stock,
          minimumStock: product.minimumStock,
          description: product.description,
        });
      };

      if (location.state?.product) {
        loadProduct(location.state.product);
      } else {
        productsApi.get(id)
          .then(loadProduct)
          .catch(err => {
            toast.error('Failed to load product details');
            console.error(err);
          });
      }
    }
  }, [id, reset, location.state]);

  const onSubmit = async (data) => {
    try {
      const { code, wholesalePrice, retailPrice, category, ...product } = data;
      const payload = {
        ...product,
        sku: code,
        category,
        retailPrice,
        sellingPrice: wholesalePrice,
      };

      if (id) {
        await productsApi.update(id, payload);
        toast.success('Product updated successfully!');
      } else {
        await productsApi.create(payload);
        toast.success('Product added successfully!');
      }
      navigate('/inventory/products');
    } catch (err) {
      toast.error(id ? 'Failed to update product' : 'Failed to add product');
      console.error(err);
    }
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {id ? 'Edit Details' : 'Add New Product'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {id ? 'Update product details in your inventory' : 'Create a new product in your inventory'}
              </p>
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
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: 'Category is required' }}
                  render={({ field }) => (
                    <CreatableSelectDropdown
                      {...field}
                      label="Category"
                      required
                      placeholder="Select or type category"
                      options={categoryOptions}
                      value={categoryOptions.find(c => c.value === field.value || c.label === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                      onCreateOption={async (inputValue) => {
                        const newOpt = await handleCreateCategory(inputValue);
                        if (newOpt) field.onChange(newOpt.value);
                      }}
                      onDeleteOption={handleDeleteCategory}
                      error={errors.category?.message}
                    />
                  )}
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
                <Controller
                  name="color"
                  control={control}
                  render={({ field }) => (
                    <CreatableSelectDropdown
                      {...field}
                      label="Color"
                      placeholder="Select or type color"
                      options={colorOptions}
                      value={colorOptions.find(c => c.value === field.value || c.label === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                      onCreateOption={async (inputValue) => {
                        const newOpt = await handleCreateColor(inputValue);
                        if (newOpt) field.onChange(newOpt.value);
                      }}
                      onDeleteOption={handleDeleteColor}
                      error={errors.color?.message}
                    />
                  )}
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
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none transition-colors resize-none"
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
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border-2 border-primary-500">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <label className="flex items-center justify-center w-32 h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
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
              {id ? 'Update Product' : 'Add Product'}
            </Button>
          </motion.div>
        </form>
      </div>
    </MainLayout>
  );
};

export default AddProduct;
