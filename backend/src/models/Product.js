import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({

  productId: {
    type: Number,
    unique: true,
    index: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  category: {
    type: String,
    required: true
  },

  image: {
    type: String
  },

  specs: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },

  techLevel: {
    type: String
  },

  rating: {
    type: Number,
    default: 0
  },

  reviews: {
    type: Number,
    default: 0
  },

  brand: {
    type: String
  },

  warranty: {
    type: String
  },

  inStock: {
    type: Boolean,
    default: true
  }

}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);