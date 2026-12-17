import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { getProducts } from '../services/productService';
import { Filter } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ProductListing = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(200000);
  const [techLevel, setTechLevel] = useState('All');
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  useEffect(() => {
    setSearchQuery(new URLSearchParams(location.search).get('search') || '');
  }, [location.search]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
      const priceMatch = product.price <= maxPrice;
      const levelMatch = techLevel === 'All' || product.techLevel === techLevel;
      const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && priceMatch && levelMatch && searchMatch;
    });
  }, [selectedCategory, maxPrice, techLevel, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="md:w-1/4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm h-fit">
          <div className="flex items-center gap-2 mb-6 text-primary">
            <Filter size={20} />
            <h2 className="text-xl font-bold">Filters</h2>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3 dark:text-white">Category</h3>
            <div className="space-y-2">
              {categories.map(category => (
                <label key={category} className="flex items-center text-gray-700 dark:text-gray-300 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={selectedCategory === category}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mr-2 text-primary focus:ring-primary"
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3 dark:text-white">Price Range</h3>
            <input
              type="range"
              min="0"
              max="200000"
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full mb-2"
            />
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Up to ₹{maxPrice.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3 dark:text-white">Tech Level</h3>
            <select
              value={techLevel}
              onChange={(e) => setTechLevel(e.target.value)}
              className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Pro">Pro</option>
              <option value="Gamer">Gamer</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="md:w-3/4">
          <div className="mb-6">
            <h1 className="text-2xl font-bold dark:text-white">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Showing {filteredProducts.length} results
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500 dark:text-gray-400">
              No products found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;