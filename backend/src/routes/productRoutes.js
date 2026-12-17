import { Router } from 'express';
import Product from '../models/Product.js';

const router = Router();

// GET ALL PRODUCTS WITH FILTERS
router.get('/', async (req, res, next) => {

  try {

    const {
      search,
      category,
      brand,
      techLevel,
      minPrice,
      maxPrice,
      sort
    } = req.query;

    const filter = {};

    // Category filter
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Search by product name or brand
    if (search) {

      const searchRegex = {
        $regex: search,
        $options: 'i'
      };

      filter.$or = [
        { name: searchRegex },
        { brand: searchRegex }
      ];

    }

    // Brand filter
    if (brand) {
      filter.brand = brand;
    }

    // Tech level filter
    if (techLevel && techLevel !== 'All') {
      filter.techLevel = techLevel;
    }

    // Price filter
    if (minPrice || maxPrice) {

      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }

    }

    // Sorting
    let sortOption = { productId: 1 };

    if (sort === 'price-low') {
      sortOption = { price: 1 };
    }

    if (sort === 'price-high') {
      sortOption = { price: -1 };
    }

    if (sort === 'rating') {
      sortOption = { rating: -1 };
    }

    const products = await Product.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {

    next(error);

  }

});


// GET SINGLE PRODUCT
router.get('/:id', async (req, res, next) => {

  try {

    const product = await Product.findOne({
      productId: Number(req.params.id)
    });

    if (!product) {

      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });

    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {

    next(error);

  }

});

export default router;