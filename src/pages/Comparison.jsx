import React, { useState } from 'react';
import { products } from '../data/products';
import { X, Check } from 'lucide-react';

const Comparison = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const toggleProduct = (product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product.id));
    } else {
      if (selectedProducts.length < 3) {
        setSelectedProducts([...selectedProducts, product]);
      } else {
        alert("You can compare max 3 products");
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">Smart Comparison</h1>

      {/* Product Selection Area */}
      <div className="mb-10">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Select Products to Compare (Max 3)</h3>
        <div className="flex overflow-x-auto gap-4 pb-4">
          {products.map(product => (
            <div 
              key={product.id}
              onClick={() => toggleProduct(product)}
              className={`min-w-[200px] border rounded-lg p-3 cursor-pointer transition-all ${
                selectedProducts.find(p => p.id === product.id)
                  ? 'border-primary bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
              }`}
            >
              <img src={product.image} alt={product.name} className="w-full h-24 object-cover rounded mb-2" />
              <div className="font-medium text-sm truncate dark:text-white">{product.name}</div>
              <div className="text-primary font-bold text-sm">₹{product.price.toLocaleString('en-IN')}</div>
              {selectedProducts.find(p => p.id === product.id) && (
                <div className="mt-2 text-center text-xs bg-primary text-white rounded py-1">Selected</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      {selectedProducts.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden">
            <thead>
              <tr>
                <th className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900 w-1/4">Feature</th>
                {selectedProducts.map(product => (
                  <th key={product.id} className="p-4 border-b dark:border-gray-700 min-w-[200px]">
                    <div className="flex flex-col items-center text-center">
                      <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded mb-2" />
                      <span className="font-bold dark:text-white">{product.name}</span>
                      <button 
                        onClick={() => toggleProduct(product)}
                        className="mt-2 text-red-500 hover:text-red-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Price</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center font-bold text-lg text-primary">
                    ₹{product.price.toLocaleString('en-IN')}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Rating</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center dark:text-gray-300">
                    {product.rating} ⭐ ({product.reviews})
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Brand</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center dark:text-gray-300">
                    {product.brand}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Warranty</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center dark:text-gray-300">
                    {product.warranty}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Tech Level</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center dark:text-gray-300">
                    <span className={`px-2 py-1 rounded text-xs ${
                      product.techLevel === 'Pro' ? 'bg-purple-100 text-purple-800' :
                      product.techLevel === 'Gamer' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {product.techLevel}
                    </span>
                  </td>
                ))}
              </tr>
              {/* Dynamic Specs Comparison - Simplified for demo */}
              <tr>
                <td className="p-4 border-b dark:border-gray-700 font-semibold bg-gray-50 dark:bg-gray-900 dark:text-white">Specs</td>
                {selectedProducts.map(product => (
                  <td key={product.id} className="p-4 border-b dark:border-gray-700 text-center align-top dark:text-gray-300">
                    <ul className="text-left list-disc list-inside">
                      {Object.entries(product.specs).map(([key, value]) => (
                        <li key={key}><span className="capitalize">{key}</span>: {value}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">Select products above to start comparing specs and prices.</p>
        </div>
      )}
    </div>
  );
};

export default Comparison;