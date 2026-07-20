export interface VariantDto {
  sku: string;
  color: string | null;
  size: string | null;
  purchase_price: number;
  selling_price: number;
  stock: number;
  image_url?: string;
  discounted_price?: number | null;
  active_promotion_name?: string | null;
}

export interface ProductDto {
  id: string;
  name: string;
  description: string;
  category: string;
  variants: VariantDto[];
  image_urls: string[];
}

export interface Variant {
  sku: string;
  color: string | null;
  size: string | null;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  imageUrl?: string;
  discountedPrice?: number | null;
  activePromotionName?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  variants: Variant[];
  imageUrls: string[];
}
