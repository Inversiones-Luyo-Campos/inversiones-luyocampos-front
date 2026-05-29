interface ProductInfoProps {
  name: string;
  code: string;
  sourceSheet: string;
  basePrice: number;
}

export const ProductInfo = ({ name, code, sourceSheet, basePrice }: ProductInfoProps) => {
  return (
    <div>
      <span className="text-xs tracking-[0.3em] font-medium text-secondary/60 uppercase">
        {sourceSheet} / {code}
      </span>
      <h1 className="text-5xl font-serif font-bold tracking-tight text-primary mt-4 uppercase">
        {name}
      </h1>
      <div className="flex items-baseline gap-4 mt-6">
        <span className="text-3xl font-bold tracking-tight font-body">
          S/ {basePrice.toFixed(2)}
        </span>
        <span className="text-on-primary-container text-sm font-medium uppercase">
          Disponible
        </span>
      </div>
    </div>
  );
};
