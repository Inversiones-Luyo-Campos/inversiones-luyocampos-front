import { useState } from 'react';

interface ProductGalleryProps {
  imageUrls: string[];
}

const optimizeCloudinaryUrl = (url: string): string => {
  if (!url) return '';
  if (url.includes('/upload/')) {
    return url.replace('/upload/', '/upload/c_fill,w_800,h_800,f_auto,q_auto/');
  }
  return url;
};

export const ProductGallery = ({ imageUrls }: ProductGalleryProps) => {
  // Prevenir que la galería se rompa si la memoria se queda en un índice mayor a las fotos disponibles
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevPrimary, setPrevPrimary] = useState(imageUrls[0]);

  if (imageUrls[0] !== prevPrimary) {
    setPrevPrimary(imageUrls[0]);
    setActiveIndex(0);
  }

  // Prevenir que la galería se rompa si la memoria se queda en un índice mayor a las fotos disponibles
  const safeActiveIndex = activeIndex >= imageUrls.length ? 0 : activeIndex;
  const mainImage = imageUrls.length > 0 ? imageUrls[safeActiveIndex] : '';

  return (
    <div className="space-y-6">
      <div className="aspect-[4/5] overflow-hidden bg-surface-container-low rounded-lg">
        {mainImage && (
          <img
            src={optimizeCloudinaryUrl(mainImage)}
            alt="Main product"
            className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-700"
          />
        )}
      </div>
      
      {imageUrls.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {imageUrls.map((url, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={url}
                onClick={() => setActiveIndex(index)}
                className={`aspect-square bg-surface-container overflow-hidden rounded cursor-pointer transition-all ${
                  isActive ? 'ring-1 ring-primary' : 'hover:opacity-80'
                }`}
              >
                <img
                  src={optimizeCloudinaryUrl(url)}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
