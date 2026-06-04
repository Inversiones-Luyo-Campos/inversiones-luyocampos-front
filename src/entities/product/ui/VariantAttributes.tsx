interface VariantAttributesProps {
  availableSizes: string[];
  availableColors: string[];
  selectedSize: string | null;
  selectedColor: string | null;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
}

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
      {availableSizes.length > 0 && (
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
                      ? 'border-primary bg-primary text-white'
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

      {availableColors.length > 0 && (
        <div className="space-y-3 pt-2">
          <label className="text-[10px] tracking-[0.2em] font-bold text-secondary uppercase">
            Color
          </label>
          <div className="flex gap-4 flex-wrap">
            {availableColors.map((color) => {
              const isSelected = color === selectedColor;
              return (
                <button
                  key={color}
                  onClick={() => onColorChange(color)}
                  style={{ backgroundColor: color }}
                  className={`w-8 h-8 rounded-full transition-all ring-2 ring-offset-2 ${
                    isSelected
                      ? 'ring-primary'
                      : 'ring-transparent hover:ring-outline-variant'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
