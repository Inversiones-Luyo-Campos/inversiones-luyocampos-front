import { useGetCategoriesQuery } from '../../../entities/catalog/category/api/categoryApi';

interface ArrivalsSidebarFiltersProps {
  selectedCategories?: number[];
  onCategoryChange?: (categoryId: number) => void;
  minPrice?: number;
  onMinPriceChange?: (price: number) => void;
  maxPrice?: number;
  onMaxPriceChange?: (price: number) => void;
}

export const ArrivalsSidebarFilters = ({
  selectedCategories = [],
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange
}: ArrivalsSidebarFiltersProps) => {
  const { data: categories = [] } = useGetCategoriesQuery({ catalogId: 2 });

  return (
    <aside className="w-full md:w-72 bg-surface-container-low p-6 md:p-8 border-b md:border-b-0 md:border-r border-outline-variant/20">
      <h2 className="text-[#001F3F] font-bold text-sm tracking-widest uppercase mb-8">FILTROS</h2>
      
      <div className="space-y-6">
        {categories.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-4">Categoría</h3>
            <div className="space-y-3">
              {categories.map(cat => (
                <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox"
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() => onCategoryChange && onCategoryChange(cat.id)}
                    className="w-4 h-4 border-outline rounded-none checked:bg-primary" 
                  />
                  <span className="text-xs uppercase tracking-wider text-on-surface group-hover:text-primary">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="pt-8">
          <h3 className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-4">Rango de Precio</h3>
          <div className="space-y-4">
            <div className="flex justify-between gap-4">
              <div className="flex-1">
                <span className="block text-[8px] text-secondary mb-1">MIN (S/)</span>
                <input 
                  type="number"
                  min="0"
                  placeholder="0"
                  className="w-full border-b border-outline py-1 text-[12px] font-bold bg-transparent focus:outline-none focus:border-primary"
                  value={minPrice || ''}
                  onChange={(e) => onMinPriceChange && onMinPriceChange(Number(e.target.value))}
                />
              </div>
              <div className="flex-1 text-right">
                <span className="block text-[8px] text-secondary mb-1">MAX (S/)</span>
                <input 
                  type="number"
                  min="0"
                  placeholder="500"
                  className="w-full border-b border-outline py-1 text-[12px] font-bold bg-transparent text-right focus:outline-none focus:border-primary"
                  value={maxPrice || ''}
                  onChange={(e) => onMaxPriceChange && onMaxPriceChange(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
