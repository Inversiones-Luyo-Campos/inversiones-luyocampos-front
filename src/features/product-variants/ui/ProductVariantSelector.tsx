import { useState, useMemo, useEffect } from 'react';
import type { Variant } from '@/entities/product/model/types';
import { VariantAttributes } from '@/entities/product/ui/VariantAttributes';

interface ProductVariantSelectorProps {
  variants: Variant[];
  onVariantChange: (variant: Variant | null) => void;
  onColorChangePreview?: (color: string | null) => void;
}

export const ProductVariantSelector = ({
  variants,
  onVariantChange,
  onColorChangePreview,
}: ProductVariantSelectorProps) => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const isSpecialCase = useMemo(() => {
    if (variants.length === 1) {
      const v = variants[0];
      if ((!v.color || v.color === 'N/A') && (!v.size || v.size === 'ÚNICA')) {
        return true;
      }
    }
    return false;
  }, [variants]);

  const availableColors = useMemo(() => {
    if (isSpecialCase) return [];
    const colors = variants
      .map((v) => v.color?.trim().toUpperCase())
      .filter((c): c is string => !!c);
    return Array.from(new Set(colors));
  }, [variants, isSpecialCase]);

  const availableSizes = useMemo(() => {
    if (isSpecialCase || !selectedColor) return [];
    const sizes = variants
      .filter((v) => v.color?.trim().toUpperCase() === selectedColor)
      .map((v) => v.size?.trim().toUpperCase())
      .filter((s): s is string => !!s);
    return Array.from(new Set(sizes));
  }, [variants, selectedColor, isSpecialCase]);

  useEffect(() => {
    if (isSpecialCase) {
      onVariantChange(variants[0]);
    } else {
      const match = variants.find(
        (v) => v.color?.trim().toUpperCase() === selectedColor && v.size?.trim().toUpperCase() === selectedSize
      );
      onVariantChange(match || null);
    }
  }, [selectedColor, selectedSize, variants, isSpecialCase, onVariantChange]);

  const handleColorChange = (color: string) => {
    if (color === selectedColor) {
      setSelectedColor(null);
      setSelectedSize(null);
      onColorChangePreview?.(null);
      return;
    }
    
    setSelectedColor(color);
    onColorChangePreview?.(color);
    const newSizes = variants
      .filter((v) => v.color?.trim().toUpperCase() === color)
      .map((v) => v.size?.trim().toUpperCase())
      .filter((s): s is string => !!s);

    if (newSizes.length === 1 && newSizes[0] === 'ÚNICA') {
      setSelectedSize('ÚNICA');
    } else if (selectedSize && !newSizes.includes(selectedSize)) {
      setSelectedSize(null);
    }
  };

  const handleSizeChange = (size: string) => {
    if (size === selectedSize) {
      setSelectedSize(null);
      return;
    }
    setSelectedSize(size);
  };

  if (isSpecialCase) {
    return null;
  }

  return (
    <VariantAttributes
      availableSizes={availableSizes}
      availableColors={availableColors}
      selectedSize={selectedSize}
      selectedColor={selectedColor}
      onSizeChange={handleSizeChange}
      onColorChange={handleColorChange}
    />
  );
};
