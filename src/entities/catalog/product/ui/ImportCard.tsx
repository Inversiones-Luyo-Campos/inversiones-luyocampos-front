import { Link } from 'react-router-dom';
import { Button } from '../../../../shared/ui/Button';

interface ImportCardProps {
  product?: any;
  name?: string;
  price?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const ImportCard = ({ product, name, price, imageUrl, imageAlt }: ImportCardProps) => {
  const displayName = product?.name || name || 'Product Name';
  const variants = product?.variants || [];
  
  let displayPrice = price || 'S/ 0.00';
  if (variants.length > 0) {
    const minPrice = Math.min(...variants.map(v => Number(v.sellingPrice) || 0));
    displayPrice = `Desde S/ ${minPrice.toFixed(2)}`;
  } else if (product?.sellingPrice) {
    displayPrice = `S/ ${product.sellingPrice}`; 
  }

  const rawImageUrl = (product?.imageUrls && product.imageUrls.length > 0) 
    ? product.imageUrls[0] 
    : (variants.length > 0 && variants[0].imageUrl) 
      ? variants[0].imageUrl 
      : (product?.imageUrl || imageUrl);
  
  const finalImageUrl = (rawImageUrl && (rawImageUrl.startsWith('http://') || rawImageUrl.startsWith('https://')))
    ? rawImageUrl
    : 'https://via.placeholder.com/300x400?text=No+Image';

  const productId = product?.id || 1;

  return (
    <Link to={`/producto/${productId}`} className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group flex flex-col items-center cursor-pointer">
      <div className="w-full aspect-square overflow-hidden mb-8 bg-surface rounded-lg">
        <img 
          alt={displayName}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
          src={finalImageUrl} 
        />
      </div>
      <div className="text-center w-full">
        <h3 className="text-lg font-headline text-on-secondary-fixed mb-2">{displayName}</h3>
        <p className="text-xl font-bold text-on-primary-container mb-6">{displayPrice}</p>
        <Button className="w-full py-4 text-xs" variant="outline">
          AÑADIR AL CARRO
        </Button>
      </div>
    </Link>
  );
};
