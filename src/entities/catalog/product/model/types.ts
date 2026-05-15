export interface ProductApiResponse {
  id: number;
  name: string;
  slug: string;
  sku: string;
  description?: string;
  short_description?: string;
  selling_price: string;
  purchase_price?: string;
  is_active: boolean;
  stock: number;
  image_url?: string;
  source_sheet?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string;
  description?: string;
  shortDescription?: string;
  sellingPrice: string;
  purchasePrice?: string;
  isActive: boolean;
  stock: number;
  imageUrl?: string;
  sourceSheet?: string;
  createdAt?: string;
  updatedAt?: string;
}
