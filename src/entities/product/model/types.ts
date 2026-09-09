export interface VariantDto {
  sku: string;
  color: string | null;
  size: string | null;
  purchase_price: number;
  selling_price: number;
  stock: number;
  discounted_price?: number | null;
  active_promotion_name?: string | null;
}

export interface ProductDto {
  id: string;
  name: string;
  description: string;
  category: string;
  brand?: { id: number; name: string; image_url?: string; slug: string } | null;
  variants: VariantDto[];
  images?: { id: number; url: string; color: string | null }[];
}

export interface Variant {
  sku: string;
  color: string | null;
  size: string | null;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  discountedPrice?: number | null;
  activePromotionName?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  brand?: { id: number; name: string; imageUrl?: string; slug: string } | null;
  variants: Variant[];
  images: { id: number; url: string; color: string | null }[];
}
