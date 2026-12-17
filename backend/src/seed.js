import 'dotenv/config';
import mongoose from 'mongoose';

import Product from './models/Product.js';

import { products } from '../../src/data/products.js';

const seedProducts = async () => {

  try {

    // Connect MongoDB
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully");

    // Clear existing products
    await Product.deleteMany({});

    console.log("Old products removed");

    // Import products from frontend
    const formattedProducts = products.map(
      ({ id, ...product }) => ({
        ...product,
        productId: id
      })
    );

    // Insert products into MongoDB
    await Product.insertMany(formattedProducts);

    console.log(`${products.length} Products Imported Successfully`);

  } catch (error) {

    console.error("Seeding Error:", error);

  } finally {

    await mongoose.disconnect();

    console.log("MongoDB Disconnected");

  }

};

seedProducts();