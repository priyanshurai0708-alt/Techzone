import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Truck, Shield, Rotate3d, CheckCircle, Camera, Smartphone } from 'lucide-react';
import RecentlyViewed from '../components/RecentlyViewed';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const [rotation, setRotation] = useState(0);
  const [showAR, setShowAR] = useState(false);

  useEffect(() => {
    if (product) {
      const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      // Remove current id if exists to push it to the top (most recent)
      const newIds = viewedIds.filter(vId => vId !== product.id);
      newIds.push(product.id);
      // Limit to 10 stored items
      if (newIds.length > 10) newIds.shift();
      localStorage.setItem('recentlyViewed', JSON.stringify(newIds));
    }
  }, [product]);

  if (!product) {
    return <div className="container mx-auto px-4 py-20 text-center">Product not found</div>;
  }

  // Simulated 360 view effect
  const handleRotate = () => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 10) % 360);
    }, 100);
    setTimeout(() => clearInterval(interval), 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* AR Modal */}
      {showAR && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6 relative">
            <button 
              onClick={() => setShowAR(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-300"
            >
              <X size={24} />
            </button>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4 dark:text-white">AR Try-On Simulation</h3>
              <div className="bg-gray-100 dark:bg-gray-700 h-64 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-400 flex flex-col items-center">
                    <Camera size={48} className="mb-2" />
                    Camera Feed Active
                  </span>
                </div>
                <img 
                  src={product.image} 
                  alt="AR Overlay" 
                  className="w-32 h-32 object-contain absolute opacity-80 mix-blend-multiply dark:mix-blend-normal"
                  style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                />
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Point your camera at your wrist/face to see how {product.name} looks!
              </p>
              <button 
                onClick={() => setShowAR(false)}
                className="bg-primary text-white px-6 py-2 rounded-full font-bold"
              >
                Looks Good!
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-10">
        {/* Product Images & 360 View */}
        <div className="md:w-1/2">
          <div className="relative bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm mb-4 flex items-center justify-center h-96 overflow-hidden group">
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-h-full object-contain transition-transform duration-100"
              style={{ transform: `rotateY(${rotation}deg)` }}
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button 
                onClick={handleRotate}
                className="bg-white/80 dark:bg-gray-700/80 p-2 rounded-full shadow hover:bg-white transition-colors"
                title="360 View"
              >
                <Rotate3d className="text-primary w-6 h-6" />
              </button>
              {(product.category === 'Smartwatches' || product.category === 'Earbuds') && (
                <button 
                  onClick={() => setShowAR(true)}
                  className="bg-white/80 dark:bg-gray-700/80 p-2 rounded-full shadow hover:bg-white transition-colors"
                  title="AR Try-On"
                >
                  <Smartphone className="text-purple-600 w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="md:w-1/2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                {product.brand}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                {product.name}
              </h1>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              product.techLevel === 'Pro' ? 'bg-purple-100 text-purple-800' :
              product.techLevel === 'Gamer' ? 'bg-red-100 text-red-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {product.techLevel} Edition
            </span>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="ml-2 text-gray-600 dark:text-gray-400">
              {product.rating} ({product.reviews} reviews)
            </span>
            <span className="mx-4 text-gray-300">|</span>
            <span className="text-green-600 font-medium flex items-center">
              <CheckCircle className="w-4 h-4 mr-1" /> In Stock
            </span>
          </div>

          <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            ₹{product.price.toLocaleString('en-IN')}
            <span className="text-sm text-gray-500 font-normal ml-2">inclusive of all taxes</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="bg-gray-50 dark:bg-gray-800 p-3 rounded border border-gray-100 dark:border-gray-700">
                <span className="block text-xs text-gray-500 uppercase">{key}</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-primary hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
            >
              Add to Cart
            </button>
            <Link 
              to="/comparison"
              className="px-6 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg font-bold text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              Compare
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              <span>Free Delivery by Tomorrow</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>{product.warranty} Warranty</span>
            </div>
          </div>
        </div>
      </div>
      
      <RecentlyViewed />
    </div>
  );
};

// Simple X icon component since I cannot import it from lucide-react inside the component file if not top level
const X = ({ size = 24, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 18 18" />
  </svg>
);

export default ProductDetail;