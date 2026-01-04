import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4 dark:text-white">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any tech gear yet.</p>
        <Link to="/products" className="bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8 dark:text-white">Shopping Cart ({totalItems} items)</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
            {cart.map(item => (
              <div key={item.id} className="p-4 border-b border-gray-100 dark:border-gray-700 last:border-0 flex gap-4">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <Link to={`/product/${item.id}`} className="font-semibold text-lg text-gray-800 dark:text-white hover:text-primary">
                      {item.name}
                    </Link>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <div className="text-sm text-gray-500 mb-4">{item.category} | {item.brand}</div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center border rounded-md dark:border-gray-600">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-4 font-medium dark:text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="font-bold text-lg dark:text-white">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6 dark:text-white">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax (GST 18%)</span>
                <span>Included</span>
              </div>
              <div className="border-t pt-4 flex justify-between font-bold text-xl dark:text-white">
                <span>Total</span>
                <span>₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-lg font-bold shadow-lg transition-colors mb-4"
            >
              Proceed to Checkout
            </button>
            
            <Link to="/products" className="flex items-center justify-center text-primary hover:underline">
              <ArrowLeft size={16} className="mr-2" /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;