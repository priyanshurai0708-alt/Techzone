
import { apiRequest } from "./api";

// Fetch all products
export const getProducts = async (filters = {}) => {

  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value);
    }
  });

  const data = await apiRequest(
    `/products?${query.toString()}`
  );

  // Support both API response formats
  const products = Array.isArray(data)
    ? data
    : data.products || [];

  // MongoDB productId becomes frontend id
  return products.map(product => ({
    ...product,
    id: product.productId ?? product.id
  }));
};


// Fetch single product
export const getProductById = async (id) => {

  const data = await apiRequest(`/products/${id}`);

  const product = data.product || data;

  return {
    ...product,
    id: product.productId ?? product.id
  };

};