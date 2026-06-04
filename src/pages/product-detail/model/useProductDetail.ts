import { useState, useEffect } from 'react';
import type { Product, ProductDto } from '@/entities/product/model/types';
import { mapProductIn } from '@/entities/product/lib/mapProductIn';
import { ProductService } from '@/entities/product/api/product.service';

export const useProductDetail = (productId: string | undefined) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        if (!productId) throw new Error('No product ID provided');

        // Fetch single product
        const { rawProduct } = await ProductService.getProductById(productId);
        if (!rawProduct) {
          throw new Error('Product not found in nested response');
        }
        const mappedProduct = mapProductIn(rawProduct);
        setProduct(mappedProduct);

        // Fetch related products (mocking by just fetching all)
        const { rawProducts } = await ProductService.getProducts();
        const relatedDtos: ProductDto[] = rawProducts.filter((p: ProductDto) => String(p.id) !== String(productId)).slice(0, 4);
        const mappedRelated = relatedDtos.map(mapProductIn);
        setRelatedProducts(mappedRelated);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductDetails();
  }, [productId]);

  return { product, relatedProducts, isLoading, hasError };
};
