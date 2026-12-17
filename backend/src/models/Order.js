import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, productId: Number, name: String, price: Number, quantity: { type: Number, min: 1 }, image: String }],
  shipping: { name: String, email: String, address: String, city: String, zip: String },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['card', 'upi', 'cod'], default: 'cod' },
  status: { type: String, enum: ['placed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'placed' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
