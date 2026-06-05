import type { ProductDto } from '../model/types';

const API_URL = import.meta.env.VITE_API_URL;

export const ProductService = {
  async getProducts(): Promise<{ rawProducts: ProductDto[] }> {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch product data');
    }
    const responseJson = await response.json();
    
    let rawProducts = [];
    if (Array.isArray(responseJson.data)) {
      rawProducts = responseJson.data;
    } else if (responseJson.data && Array.isArray(responseJson.data.data)) {
      rawProducts = responseJson.data.data;
    }

    return { rawProducts };
  },

  async getProductById(id: string): Promise<{ rawProduct: ProductDto }> {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product data');
    }
    const responseJson = await response.json();
    return {
      rawProduct: responseJson.data?.data || responseJson.data,
    };
  },
};
