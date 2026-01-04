import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ArrowRight, Truck, ShieldCheck, Cpu, Clock, Zap } from 'lucide-react';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const dealProduct = products.find(p => p.id === 8) || products[0]; // Alienware or first product
  
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 }; // Reset
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Future Tech, <br /> Delivered Today.
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Discover the latest gadgets tailored for the Indian tech enthusiast.
              From gaming rigs to smart wearables.
            </p>
            <Link to="/products" className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center">
              Shop Now <ArrowRight className="ml-2" />
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600&auto=format&fit=crop&q=60" 
              alt="VR Headset" 
              className="rounded-lg shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Deal of the Day */}
      <section className="container mx-auto px-4 -mt-10 relative z-10 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-red-500 font-bold mb-2">
              <Zap className="fill-current" /> DEAL OF THE DAY
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {dealProduct.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-lg">
              Get the ultimate performance at an unbeatable price. Limited stocks available for this exclusive daily offer.
            </p>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-gray-900 dark:text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-xs text-gray-500 uppercase">Hours</span>
              </div>
              <span className="text-2xl font-bold text-gray-400">:</span>
              <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-gray-900 dark:text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-xs text-gray-500 uppercase">Mins</span>
              </div>
              <span className="text-2xl font-bold text-gray-400">:</span>
              <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-red-500">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-xs text-gray-500 uppercase">Secs</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <span className="text-3xl font-bold text-primary">₹{(dealProduct.price * 0.85).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
               <span className="text-xl text-gray-400 line-through">₹{dealProduct.price.toLocaleString('en-IN')}</span>
               <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-bold">15% OFF</span>
            </div>
            <div className="mt-6">
              <Link to={`/product/${dealProduct.id}`} className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
                Grab Deal
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
             <div className="relative">
               <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
               <img src={dealProduct.image} alt={dealProduct.name} className="relative z-10 w-full max-w-sm object-contain drop-shadow-2xl" />
             </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-10 bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <Truck className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-lg font-semibold dark:text-white">Same-Day Delivery</h3>
            <p className="text-gray-500 dark:text-gray-400">Available in major metro cities</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-lg font-semibold dark:text-white">100% Genuine</h3>
            <p className="text-gray-500 dark:text-gray-400">Anti-Fake QR Verification</p>
          </div>
          <div className="flex flex-col items-center">
            <Cpu className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-lg font-semibold dark:text-white">Tech Expert Support</h3>
            <p className="text-gray-500 dark:text-gray-400">24/7 Live Chat with AI & Humans</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold dark:text-white">Trending Now</h2>
          <Link to="/products" className="text-primary hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;