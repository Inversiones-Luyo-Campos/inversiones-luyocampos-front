import type { ProductDto } from '../model/types';

const API_URL = import.meta.env.VITE_API_URL;

export const ProductService = {
  async getProducts(): Promise<{ rawProducts: ProductDto[] }> {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch product data');
    }
    const responseJson = await response.json();
    return {
      rawProducts: responseJson.data.data.data,
    };
  },
};
