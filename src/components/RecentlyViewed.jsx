import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const RecentlyViewed = () => {
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    const viewed = products.filter(p => viewedIds.includes(p.id));
    // Sort by order of viewing (most recent first) - reversing the ids list logic if needed
    // But simplistic filter is fine for now, or better: map ids to products
    const orderedViewed = viewedIds
      .map(id => products.find(p => p.id === id))
      .filter(p => p !== undefined);
      
    setRecentProducts(orderedViewed.reverse().slice(0, 5)); // Show last 5
  }, []);

  if (recentProducts.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Recently Viewed</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {recentProducts.map(product => (
          <Link key={product.id} to={`/product/${product.id}`} className="group block bg-white dark:bg-gray-800 rounded-lg p-4 shadow hover:shadow-lg transition-shadow">
            <div className="aspect-square rounded-md overflow-hidden mb-3 bg-gray-100 dark:bg-gray-700">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <h3 className="font-semibold text-sm truncate dark:text-white">{product.name}</h3>
            <p className="text-primary font-bold text-sm">₹{product.price.toLocaleString('en-IN')}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
