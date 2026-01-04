import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white hover:text-primary truncate">
              {product.name}
            </h3>
          </Link>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded dark:bg-blue-900 dark:text-blue-200">
            {product.techLevel}
          </span>
        </div>
        
        <div className="flex items-center mb-2">
          <Star className="text-yellow-400 w-4 h-4 fill-current" />
          <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;