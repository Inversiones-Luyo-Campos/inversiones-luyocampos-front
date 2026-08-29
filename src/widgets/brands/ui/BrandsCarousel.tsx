import { useGetActiveBrandsQuery } from '../../../entities/catalog/brand/api/brandApi';
import { Link } from 'react-router-dom';

export const BrandsCarousel = () => {
  const { data: brands = [], isLoading } = useGetActiveBrandsQuery();

  // Filter only brands that have images
  const brandsWithImages = brands.filter((brand) => brand.imageUrl);

  if (isLoading) {
    return (
      <section className="py-16 bg-surface-container-lowest border-y border-outline-variant/20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 flex justify-center gap-12 animate-pulse">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="w-32 h-16 bg-surface-container-high rounded opacity-20"></div>
          ))}
        </div>
      </section>
    );
  }

  if (brandsWithImages.length === 0) return null;

  return (
    <section className="py-16 bg-surface-container-lowest border-y border-outline-variant/20 overflow-hidden relative group">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <h2 className="text-center text-xs tracking-[0.2em] font-bold text-secondary uppercase mb-10">
          Nuestras Marcas Destacadas
        </h2>
        
        {/* Carousel container */}
        <div className="flex overflow-x-auto gap-12 md:gap-24 items-center no-scrollbar snap-x snap-mandatory hide-scrollbar justify-start md:justify-center">
          {brandsWithImages.map((brand) => (
            <Link 
              key={brand.id}
              to={`/buscar?brandId=${brand.id}`}
              className="flex-shrink-0 snap-center opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-300 min-w-[100px] flex items-center justify-center"
              title={`Ver productos de ${brand.name}`}
            >
              <img 
                src={brand.imageUrl} 
                alt={brand.name} 
                className="max-h-16 w-auto object-contain mix-blend-multiply" 
              />
            </Link>
          ))}
        </div>
        
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </div>
    </section>
  );
};
