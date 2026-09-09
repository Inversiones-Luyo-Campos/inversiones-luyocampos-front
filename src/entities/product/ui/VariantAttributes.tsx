interface VariantAttributesProps {
  availableSizes: string[];
  availableColors: string[];
  selectedSize: string | null;
  selectedColor: string | null;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
}

const colorMap: Record<string, string> = {
  'negro': '#000000',
  'blanco': '#FFFFFF',
  'rojo': '#FF0000',
  'azul': '#0000FF',
  'verde': '#008000',
  'amarillo': '#FFFF00',
  'naranja': '#FFA500',
  'rosa': '#FFC0CB',
  'morado': '#800080',
  'gris': '#808080',
  'marron': '#A52A2A',
  'marrón': '#A52A2A',
  'celeste': '#87CEEB',
  'beige': '#F5F5DC',
  'turquesa': '#40E0D0',
  'vino': '#722F37',
  'plomo': '#708090',
  'fucsia': '#FF00FF',
  'dorado': '#FFD700',
  'plateado': '#C0C0C0',
};

const getColorHex = (colorName: string) => {
  const normalized = colorName.toLowerCase().trim();
  if (normalized.startsWith('#')) return normalized;
  return colorMap[normalized] || null;
};


export const VariantAttributes = ({
  availableSizes,
  availableColors,
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
}: VariantAttributesProps) => {
  return (
    <div className="space-y-5">
      {availableSizes.length > 0 && !(availableSizes.length === 1 && availableSizes[0] === 'ÚNICA') && (
        <div className="space-y-3">
          <label className="text-[10px] tracking-[0.2em] font-bold text-secondary uppercase">
            Talla
          </label>
          <div className="flex gap-2 flex-wrap">
            {availableSizes.map((size) => {
              const isSelected = size === selectedSize;
              return (
                <button
                  key={size}
                  onClick={() => onSizeChange(size)}
                  className={`w-12 h-12 flex items-center justify-center border text-sm font-medium transition-colors ${
                    isSelected
                      ? 'border-primary ring-1 ring-primary text-primary'
                      : 'border-outline-variant hover:border-primary text-on-surface'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {availableColors.length > 0 && !(availableColors.length === 1 && availableColors[0] === 'N/A') && (
        <div className="space-y-3 pt-2">
          <label className="text-[10px] tracking-[0.2em] font-bold text-secondary uppercase">
            Color
          </label>
          <div className="flex gap-4 flex-wrap">
            {availableColors.map((color) => {
              const isSelected = color === selectedColor;
              const hexColor = getColorHex(color);
              
              return (
                <button
                  key={color}
                  onClick={() => onColorChange(color)}
                  className={`px-4 py-2 flex items-center gap-2 border text-sm font-medium transition-colors rounded-full uppercase tracking-wider ${
                    isSelected
                      ? 'border-primary ring-1 ring-primary text-primary'
                      : 'border-outline-variant hover:border-primary text-on-surface'
                  }`}
                >
                  {hexColor && (
                    <span 
                      className={`w-4 h-4 rounded-full border ${hexColor === '#FFFFFF' ? 'border-outline-variant' : 'border-transparent'}`}
                      style={{ backgroundColor: hexColor }}
                    />
                  )}
                  {color}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
