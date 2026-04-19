interface ProductCardProps {
  name: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
}

export const ProductCard = ({ name, price, imageUrl, imageAlt }: ProductCardProps) => {
  return (
    <div className="group">
      <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 rounded-lg">
        <img 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          data-alt={imageAlt}
          src={imageUrl} 
        />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm tracking-wide text-secondary font-medium">{name}</h3>
        <p className="font-bold text-on-secondary-fixed">{price}</p>
      </div>
    </div>
  );
};
