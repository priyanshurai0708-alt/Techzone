import React, { useState } from 'react';
import { Cpu, HardDrive, Monitor, Mouse, Zap, ShoppingCart, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const PCBuilder = () => {
  const { addToCart } = useCart();
  const [build, setBuild] = useState({
    cpu: null,
    gpu: null,
    ram: null,
    storage: null,
    monitor: null
  });

  const [step, setStep] = useState(1);

  // Dummy parts data
  const parts = {
    cpu: [
      { id: 'c1', name: 'Intel Core i5-13600K', price: 28999, specs: '14 Cores, 5.1 GHz' },
      { id: 'c2', name: 'AMD Ryzen 7 7800X3D', price: 36999, specs: '8 Cores, 5.0 GHz' },
      { id: 'c3', name: 'Intel Core i9-13900K', price: 54999, specs: '24 Cores, 5.8 GHz' }
    ],
    gpu: [
      { id: 'g1', name: 'NVIDIA RTX 4060', price: 29999, specs: '8GB GDDR6' },
      { id: 'g2', name: 'NVIDIA RTX 4070 Ti', price: 74999, specs: '12GB GDDR6X' },
      { id: 'g3', name: 'AMD Radeon RX 7900 XT', price: 82999, specs: '20GB GDDR6' }
    ],
    ram: [
      { id: 'r1', name: 'Corsair Vengeance 16GB', price: 4999, specs: 'DDR5 5200MHz' },
      { id: 'r2', name: 'G.Skill Trident Z 32GB', price: 10999, specs: 'DDR5 6000MHz RGB' }
    ],
    storage: [
      { id: 's1', name: 'Samsung 980 Pro 1TB', price: 7999, specs: 'NVMe SSD Gen4' },
      { id: 's2', name: 'WD Black SN850X 2TB', price: 14999, specs: 'NVMe SSD Gen4' }
    ],
    monitor: [
      { id: 'm1', name: 'LG UltraGear 27"', price: 22999, specs: '1440p, 144Hz, IPS' },
      { id: 'm2', name: 'BenQ Zowie 24.5"', price: 18999, specs: '1080p, 240Hz, TN' }
    ]
  };

  const handleSelect = (category, item) => {
    setBuild({ ...build, [category]: item });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const calculateTotal = () => {
    return Object.values(build).reduce((acc, item) => acc + (item ? item.price : 0), 0);
  };

  const addAllToCart = () => {
    Object.values(build).forEach(item => {
      if (item) {
        addToCart({
          id: item.id,
          name: item.name,
          price: item.price,
          image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=100&auto=format&fit=crop&q=60',
          category: 'PC Components',
          brand: 'Custom Build'
        });
      }
    });
    alert('All selected components added to cart!');
  };

  const steps = [
    { id: 'cpu', icon: <Cpu />, title: 'Processor (CPU)' },
    { id: 'gpu', icon: <Zap />, title: 'Graphics Card (GPU)' },
    { id: 'ram', icon: <HardDrive />, title: 'Memory (RAM)' },
    { id: 'storage', icon: <HardDrive />, title: 'Storage (SSD)' },
    { id: 'monitor', icon: <Monitor />, title: 'Monitor' },
    { id: 'review', icon: <CheckCircle />, title: 'Review Build' }
  ];

  const currentCategory = steps[step - 1].id;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2 dark:text-white">PC Configurator</h1>
      <p className="text-gray-500 mb-8 dark:text-gray-400">Build your dream machine step-by-step.</p>

      {/* Progress Bar */}
      <div className="flex justify-between mb-8 overflow-x-auto pb-4">
        {steps.map((s, index) => (
          <div 
            key={s.id} 
            className={`flex flex-col items-center min-w-[80px] ${index + 1 === step ? 'text-primary font-bold' : 'text-gray-400'}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${index + 1 === step ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
              {s.icon}
            </div>
            <span className="text-xs whitespace-nowrap">{s.title}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Selection Area */}
        <div className="lg:w-2/3">
          {step <= 5 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6 dark:text-white">Select {steps[step - 1].title}</h2>
              <div className="space-y-4">
                {parts[currentCategory].map(item => (
                  <div 
                    key={item.id}
                    onClick={() => handleSelect(currentCategory, item)}
                    className={`p-4 border rounded-lg cursor-pointer flex justify-between items-center transition-all ${
                      build[currentCategory]?.id === item.id 
                        ? 'border-primary bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                    }`}
                  >
                    <div>
                      <h3 className="font-semibold text-lg dark:text-white">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.specs}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg dark:text-white">₹{item.price.toLocaleString('en-IN')}</div>
                      {build[currentCategory]?.id === item.id && (
                        <span className="text-primary text-sm font-semibold flex items-center justify-end">
                          <CheckCircle size={16} className="mr-1" /> Selected
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6 dark:text-white">Review Your Build</h2>
              <div className="space-y-4">
                {Object.entries(build).map(([key, item]) => (
                  item && (
                    <div key={key} className="flex justify-between items-center p-3 border-b dark:border-gray-700">
                      <div>
                        <span className="text-xs text-gray-500 uppercase block">{key}</span>
                        <span className="font-medium dark:text-white">{item.name}</span>
                      </div>
                      <span className="font-bold dark:text-white">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                  )
                ))}
                <div className="flex justify-between items-center pt-4 text-xl font-bold text-primary">
                  <span>Total Estimate</span>
                  <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-between mt-6">
            <button 
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-lg font-bold ${step === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white border text-gray-700 hover:bg-gray-50'}`}
            >
              Previous
            </button>
            {step < 6 ? (
              <button 
                onClick={nextStep}
                className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700"
              >
                Next Step
              </button>
            ) : (
              <button 
                onClick={addAllToCart}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 flex items-center"
              >
                <ShoppingCart className="mr-2" /> Add Build to Cart
              </button>
            )}
          </div>
        </div>

        {/* Live Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 sticky top-24">
            <h3 className="font-bold mb-4 dark:text-white">Build Summary</h3>
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">CPU</span>
                <span className="dark:text-white">{build.cpu?.name || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">GPU</span>
                <span className="dark:text-white">{build.gpu?.name || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">RAM</span>
                <span className="dark:text-white">{build.ram?.name || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Storage</span>
                <span className="dark:text-white">{build.storage?.name || '-'}</span>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between font-bold text-lg dark:text-white">
                <span>Total</span>
                <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PCBuilder;