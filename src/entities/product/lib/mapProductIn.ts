import type { Product, ProductDto, Variant, VariantDto } from '../model/types';

export const mapVariantIn = (dto: VariantDto): Variant => ({
  sku: dto.sku,
  color: dto.color,
  size: dto.size,
  purchasePrice: dto.purchase_price,
  sellingPrice: dto.selling_price,
  stock: dto.stock,
  imageUrl: dto.image_url,
});

export const mapProductIn = (dto: ProductDto): Product => ({
  id: String(dto.id),
  name: dto.name,
  description: dto.description,
  category: dto.category,
  variants: (dto.variants || []).map(mapVariantIn),
  imageUrls: dto.image_urls || [],
});
