import { Button } from '../../../../shared/ui/Button';

interface ImportCardProps {
  name: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
}

export const ImportCard = ({ name, price, imageUrl, imageAlt }: ImportCardProps) => {
  return (
    <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow group flex flex-col items-center">
      <div className="w-full aspect-square overflow-hidden mb-8 bg-surface rounded-lg">
        <img 
          alt={name}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
          data-alt={imageAlt}
          src={imageUrl} 
        />
      </div>
      <div className="text-center w-full">
        <h3 className="text-lg font-headline text-on-secondary-fixed mb-2">{name}</h3>
        <p className="text-xl font-bold text-on-primary-container mb-6">{price}</p>
        <Button className="w-full py-4 text-xs" variant="outline">
          AÑADIR AL CARRO
        </Button>
      </div>
    </div>
  );
};
