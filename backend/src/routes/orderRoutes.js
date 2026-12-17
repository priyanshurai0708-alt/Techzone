import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';
const router = Router();

router.post('/', protect, async (req, res, next) => {
  try {
    const { items, shipping, paymentMethod } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty' });
    const productIds = items.map(item => Number(item.productId));
    const products = await Product.find({ productId: { $in: productIds } });
    if (products.length !== new Set(productIds).size) return res.status(400).json({ message: 'One or more products are unavailable' });
    let totalAmount = 0;
    const orderItems = items.map(item => {
      const product = products.find(p => p.productId === Number(item.productId));
      const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
      if (!product.inStock) throw new Error(`${product.name} is out of stock`);
      totalAmount += product.price * quantity;
      return { product: product._id, productId: product.productId, name: product.name, price: product.price, quantity, image: product.image };
    });
    if (!shipping?.name || !shipping?.email || !shipping?.address || !shipping?.city || !shipping?.zip) return res.status(400).json({ message: 'Complete shipping information is required' });
    const order = await Order.create({ user: req.user._id, items: orderItems, shipping, totalAmount, paymentMethod });
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) { if (error.message?.includes('out of stock')) return res.status(400).json({ message: error.message }); next(error); }
});

router.get('/my-orders', protect, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});
export default router;
