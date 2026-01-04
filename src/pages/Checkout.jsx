import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    payment: 'card'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Simulate order placement
      setTimeout(() => {
        clearCart();
        setStep(3);
      }, 1500);
    }
  };

  if (cart.length === 0 && step !== 3) {
    navigate('/');
    return null;
  }

  if (step === 3) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold mb-4 dark:text-white">Order Placed Successfully!</h2>
        <p className="text-gray-500 mb-8 text-lg">
          Thank you for shopping with TechZone. Your order will be delivered soon.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-8 dark:text-white">Checkout</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-2/3">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            {step === 1 ? (
              <>
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
                  <input 
                    required
                    type="text" 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                    <input 
                      required
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP Code</label>
                    <input 
                      required
                      type="text" 
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                  Continue to Payment
                </button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Payment Method</h2>
                <div className="space-y-4 mb-6">
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="card" 
                      checked={formData.payment === 'card'}
                      onChange={handleChange}
                      className="mr-3"
                    />
                    <div>
                      <span className="font-semibold block dark:text-white">Credit / Debit Card</span>
                      <span className="text-sm text-gray-500">Secure transaction</span>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="upi" 
                      checked={formData.payment === 'upi'}
                      onChange={handleChange}
                      className="mr-3"
                    />
                    <div>
                      <span className="font-semibold block dark:text-white">UPI / Net Banking</span>
                      <span className="text-sm text-gray-500">Google Pay, PhonePe, Paytm</span>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="cod" 
                      checked={formData.payment === 'cod'}
                      onChange={handleChange}
                      className="mr-3"
                    />
                    <div>
                      <span className="font-semibold block dark:text-white">Cash on Delivery</span>
                      <span className="text-sm text-gray-500">Pay at your doorstep</span>
                    </div>
                  </label>
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700"
                  >
                    Back
                  </button>
                  <button type="submit" className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700">
                    Place Order
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        <div className="md:w-1/3">
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg sticky top-24">
            <h3 className="font-bold mb-4 dark:text-white">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="truncate w-40 text-gray-600 dark:text-gray-300">{item.name} (x{item.quantity})</span>
                  <span className="font-medium dark:text-white">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-lg dark:text-white">
              <span>Total Pay</span>
              <span>₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;