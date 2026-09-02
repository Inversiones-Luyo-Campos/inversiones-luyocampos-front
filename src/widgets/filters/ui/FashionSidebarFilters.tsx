import { useGetActiveBrandsQuery } from '../../../entities/catalog/brand/api/brandApi';
import { useGetCategoriesQuery } from '../../../entities/catalog/category/api/categoryApi';

interface FashionSidebarFiltersProps {
  selectedBrands?: number[];
  onBrandChange?: (brandId: number) => void;
  selectedCategories?: number[];
  onCategoryChange?: (categoryId: number) => void;
  selectedSize?: string;
  onSizeChange?: (size: string) => void;
  selectedColor?: string;
  onColorChange?: (color: string) => void;
}

export const FashionSidebarFilters = ({ 
  selectedBrands = [], 
  onBrandChange,
  selectedCategories = [],
  onCategoryChange,
  selectedSize,
  onSizeChange,
  selectedColor,
  onColorChange
}: FashionSidebarFiltersProps) => {
  const { data: activeBrands = [] } = useGetActiveBrandsQuery();
  const { data: categories = [] } = useGetCategoriesQuery({ catalogId: 1 });

  return (
    <aside className="w-full md:w-1/4 space-y-10">
      <h2 className="text-[#476083] text-xl font-semibold tracking-wide uppercase border-b border-outline-variant/20 pb-4">
        FILTROS
      </h2>
      
      {/* Categoría */}
      {categories.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">CATEGORÍA</h3>
          <div className="space-y-3">
            {categories.map(cat => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() => onCategoryChange && onCategoryChange(cat.id)}
                  className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary transition-all" 
                />
                <span className="text-sm font-medium text-on-surface-variant group-hover:text-secondary">{cat.name}</span>
              </label>
            ))}
          </div>
        </section>
      )}

      {/* Marca */}
      {activeBrands.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">MARCA</h3>
          <div className="space-y-3">
            {activeBrands.map(marca => (
              <label key={marca.id} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedBrands.includes(marca.id)}
                  onChange={() => onBrandChange && onBrandChange(marca.id)}
                  className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary transition-all" 
                />
                {marca.imageUrl && (
                  <img src={marca.imageUrl} alt={marca.name} className="h-5 w-auto object-contain" />
                )}
                <span className="text-sm font-medium text-on-surface-variant group-hover:text-secondary">{marca.name}</span>
              </label>
            ))}
          </div>
        </section>
      )}

      {/* Talla */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">TALLA</h3>
        <div className="flex flex-wrap gap-2">
          {['S', 'M', 'L', 'XL'].map((talla) => (
            <button 
              key={talla} 
              onClick={() => onSizeChange && onSizeChange(selectedSize === talla ? '' : talla)}
              className={`w-10 h-10 border ${selectedSize === talla ? 'border-secondary bg-secondary text-white' : 'border-outline-variant hover:border-secondary hover:text-secondary'} text-xs font-bold transition-all flex items-center justify-center`}
            >
              {talla}
            </button>
          ))}
        </div>
      </section>

      {/* Color */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-on-surface uppercase tracking-widest">COLOR</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { value: 'Azul', hex: '#001c3a', title: 'Azul' },
            { value: 'Blanco', hex: '#ffffff', title: 'Blanco' },
            { value: 'Rojo', hex: '#ff3523', title: 'Rojo' },
            { value: 'Negro', hex: '#1a1c1c', title: 'Negro' },
          ].map((color) => (
            <button 
              key={color.value}
              onClick={() => onColorChange && onColorChange(selectedColor === color.value ? '' : color.value)}
              className={`w-8 h-8 rounded-full border transition-transform hover:scale-110 flex items-center justify-center ${selectedColor === color.value ? 'ring-2 ring-offset-2 ring-secondary border-transparent' : 'border-outline-variant/50'}`}
              style={{ backgroundColor: color.hex }}
              title={color.title}
            >
              {selectedColor === color.value && color.value === 'Blanco' && <span className="material-symbols-outlined text-[14px] text-black">check</span>}
              {selectedColor === color.value && color.value !== 'Blanco' && <span className="material-symbols-outlined text-[14px] text-white">check</span>}
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
};
