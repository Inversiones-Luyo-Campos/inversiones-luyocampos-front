import type { Product, ProductDto, Variant, VariantDto } from '../model/types';

export const mapVariantIn = (dto: VariantDto): Variant => ({
  sku: dto.sku,
  color: dto.color,
  size: dto.size,
  purchasePrice: dto.purchase_price,
  sellingPrice: dto.selling_price,
  stock: dto.stock,
  imageUrl: dto.image_url,
  discountedPrice: dto.discounted_price,
  activePromotionName: dto.active_promotion_name,
});

export const mapProductIn = (dto: ProductDto): Product => {
  if (!dto) return {} as Product;
  const variants = (dto?.variants || []).map(mapVariantIn);
  
  return {
    id: String(dto?.id || Date.now()),
    name: dto?.name || 'Producto Sin Nombre',
    description: dto?.description || 'Sin descripción detallada.',
    category: dto?.category || 'General',
    brand: dto?.brand ? {
      id: dto.brand.id,
      name: dto.brand.name,
      imageUrl: dto.brand.image_url,
      slug: dto.brand.slug
    } : null,
    variants,
    imageUrls: dto?.image_urls && dto.image_urls.length > 0 
      ? dto.image_urls 
      : variants.length > 0 && variants[0]?.imageUrl 
        ? [variants[0].imageUrl] 
        : [],
  };
};
