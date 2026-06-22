export interface VariantApiResponse {
  id: number;
  sku: string;
  color: string;
  size: string;
  purchase_price: number;
  selling_price: number;
  stock: number;
  image_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProductApiResponse {
  id: number;
  source_sheet: string;
  code: string;
  name: string;
  variants: VariantApiResponse[];
  image_urls: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Variant {
  id: number;
  sku: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  id: number;
  sourceSheet: string;
  code: string;
  name: string;
  variants: Variant[];
  imageUrls: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductVariantPayload {
  sku: string;
  color: string;
  size: string;
  purchase_price: number;
  selling_price: number;
  stock: number;
}

export interface CreateProductPayload {
  source_sheet: string;
  code: string;
  name: string;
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
