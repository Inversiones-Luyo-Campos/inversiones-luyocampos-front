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

        const { rawProducts } = await ProductService.getProducts();
        
        const targetProductDto: ProductDto = rawProducts[0];

        if (!targetProductDto) {
          throw new Error('Product not found in nested response');
        }

        const mappedProduct = mapProductIn(targetProductDto);
        setProduct(mappedProduct);

        const relatedDtos: ProductDto[] = rawProducts.slice(1, 5);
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
