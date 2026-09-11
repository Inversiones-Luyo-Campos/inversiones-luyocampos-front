export interface VariantApiResponse {
  id: number;
  sku: string;
  color: string;
  size: string;
  purchase_price: number;
  selling_price: number;
  stock: number;
  created_at?: string;
  updated_at?: string;
  discounted_price?: number;
  active_promotion_name?: string;
}

export interface ProductApiResponse {
  id: number;
  catalog_id: number;
  category_id?: number | null;
  brand_id?: number | null;
  brand?: { id: number; name: string; image_url?: string; slug: string } | null;
  code: string;
  name: string;
  description?: string;
  variants: VariantApiResponse[];
  images?: { id: number; url: string; color: string | null }[];
  created_at?: string;
  updated_at?: string;
  average_rating?: number;
  reviews_count?: number;
}

export interface Variant {
  id: number;
  sku: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
  discountedPrice?: number;
  activePromotionName?: string;
}

export interface Product {
  id: number;
  catalogId: number;
  categoryId?: number | null;
  brandId?: number | null;
  brand?: { id: number; name: string; imageUrl?: string; slug: string } | null;
  code: string;
  name: string;
  description?: string;
  variants: Variant[];
  images: { id: number; url: string; color: string | null }[];
  createdAt?: string;
  updatedAt?: string;
  averageRating?: number;
  reviewsCount?: number;
}

export interface CreateProductVariantPayload {
  dbId?: number;
  sku: string;
  color: string;
  size?: string;
  purchase_price: number;
  selling_price: number;
  stock: number;
}

export interface CreateProductPayload {
  catalogId: number;
  categoryId: number;
  brandId?: number;
  code: string;
  name: string;
  description?: string;
  variants: CreateProductVariantPayload[];
}

export interface CreateProductResponse {
  success: boolean;
  data: {
    message: string;
    productId: number;
  };
  path: string;
  timestamp: string;
}
