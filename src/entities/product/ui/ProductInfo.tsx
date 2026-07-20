interface ProductInfoProps {
  name: string;
  code: string;
  sourceSheet: string;
  basePrice: number;
  discountedPrice?: number | null;
  activePromotionName?: string | null;
}

export const ProductInfo = ({ 
  name, 
  code, 
  sourceSheet, 
  basePrice,
  discountedPrice,
  activePromotionName
}: ProductInfoProps) => {
  return (
    <div>
      <span className="text-xs tracking-[0.3em] font-medium text-secondary/60 uppercase">
        {sourceSheet} / {code}
      </span>
      <h1 className="text-5xl font-serif font-bold tracking-tight text-primary mt-4 uppercase">
        {name}
      </h1>
      
      {activePromotionName && (
        <div className="mt-4 inline-block bg-[#ff3523] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5">
          {activePromotionName}
        </div>
      )}

      <div className="flex flex-col mt-6">
        {discountedPrice ? (
          <div className="flex flex-col">
            <span className="text-xl font-medium tracking-tight text-secondary line-through">
              S/ {basePrice.toFixed(2)}
            </span>
            <div className="flex items-baseline gap-4 mt-1">
              <span className="text-4xl font-bold tracking-tight font-body text-[#ff3523]">
                S/ {discountedPrice.toFixed(2)}
              </span>
              <span className="text-on-primary-container text-sm font-medium uppercase">
                Disponible
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-baseline gap-4">
            <span className="text-3xl font-bold tracking-tight font-body">
              S/ {basePrice.toFixed(2)}
            </span>
            <span className="text-on-primary-container text-sm font-medium uppercase">
              Disponible
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
