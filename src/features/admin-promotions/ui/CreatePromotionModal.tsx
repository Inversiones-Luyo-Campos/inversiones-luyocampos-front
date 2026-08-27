import { useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale/es';

registerLocale('es', es);
import { 
  useCreatePromotionMutation, 
  useUpdatePromotionMutation,
  type Promotion,
  DiscountType,
  PromotionTargetType
} from '../../../entities/marketing/promotions/api/promotionsApi';
import { useGetCatalogsQuery } from '../../../entities/catalog/catalogs/api/catalogApi';
import { useGetCategoriesQuery } from '../../../entities/catalog/category/api/categoryApi';
import { useGetProductsQuery } from '../../../entities/catalog/product/api/productApi';

interface CreatePromotionModalProps {
  onClose: () => void;
  editingPromotion?: Promotion | null;
}

export const CreatePromotionModal = ({ onClose, editingPromotion }: CreatePromotionModalProps) => {
  const [createPromotion, { isLoading: isCreating }] = useCreatePromotionMutation();
  const [updatePromotion, { isLoading: isUpdating }] = useUpdatePromotionMutation();
  const isLoading = isCreating || isUpdating;
  const { data: catalogs } = useGetCatalogsQuery();
  const { data: categories } = useGetCategoriesQuery();
  const { data: products } = useGetProductsQuery();

  const handleCheckboxChange = (id: number) => {
    let currentIds = formData.targetIds.split(',').map(v => v.trim()).filter(Boolean);
    const idStr = id.toString();
    if (currentIds.includes(idStr)) {
      currentIds = currentIds.filter(v => v !== idStr);
    } else {
      currentIds.push(idStr);
    }
    setFormData({ ...formData, targetIds: currentIds.join(', ') });
  };

  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    discountType: DiscountType;
    discountValue: string;
    startDate: string;
    endDate: string;
    targetType: PromotionTargetType;
    targetIds: string;
    requiredQuantity: string;
    rewardQuantity: string;
  }>({
    name: editingPromotion?.name || '',
    description: editingPromotion?.description || '',
    discountType: editingPromotion?.discountType || DiscountType.PERCENTAGE,
    discountValue: editingPromotion ? editingPromotion.discountValue.toString() : '',
    startDate: editingPromotion ? editingPromotion.startDate.substring(0, 16) : '',
    endDate: editingPromotion ? editingPromotion.endDate.substring(0, 16) : '',
    targetType: editingPromotion?.targetType || PromotionTargetType.ALL_PRODUCTS,
    targetIds: editingPromotion ? editingPromotion.targetIds.join(', ') : '',
    requiredQuantity: editingPromotion?.requiredQuantity ? editingPromotion.requiredQuantity.toString() : '',
    rewardQuantity: editingPromotion?.rewardQuantity ? editingPromotion.rewardQuantity.toString() : '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [targetSearchTerm, setTargetSearchTerm] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErrorMsg(null);
      const payload = {
        name: formData.name,
        description: formData.description,
        discountType: formData.discountType,
        discountValue: Number(formData.discountValue),
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        targetType: formData.targetType,
        targetIds: formData.targetType === PromotionTargetType.ALL_PRODUCTS 
          ? [] 
          : formData.targetIds.split(',').map(id => Number(id.trim())).filter(id => !isNaN(id)),
        requiredQuantity: (formData.discountType === DiscountType.N_X_M || formData.discountType === DiscountType.BOGO) ? Number(formData.requiredQuantity) : undefined,
        rewardQuantity: (formData.discountType === DiscountType.N_X_M || formData.discountType === DiscountType.BOGO) ? Number(formData.rewardQuantity) : undefined,
      };

      if (editingPromotion) {
        await updatePromotion({ id: editingPromotion.id, data: payload }).unwrap();
      } else {
        await createPromotion(payload).unwrap();
      }
      onClose();
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      setErrorMsg(err?.data?.message || 'Error al crear la promoción');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto py-10">
      <div className="bg-white p-8 max-w-xl w-full shadow-2xl border-t-4 border-black relative max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button onClick={onClose} className="absolute top-6 right-6 text-secondary hover:text-black transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">
          {editingPromotion ? 'EDITAR PROMOCIÓN' : 'NUEVA PROMOCIÓN'}
        </h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed">
          {editingPromotion 
            ? 'Modifica los detalles de esta campaña existente.' 
            : 'Define las reglas y alcance de tu nueva oferta.'}
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Nombre de la Campaña</label>
              <input
                required
                type="text"
                placeholder="Ej. Cyber Wow"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Descripción</label>
              <input
                required
                type="text"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Tipo de Descuento</label>
              <select
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.discountType}
                onChange={e => {
                  const newType = e.target.value as DiscountType;
                  if (newType === DiscountType.BOGO) {
                    setFormData({ ...formData, discountType: newType, requiredQuantity: '2', rewardQuantity: '1' });
                  } else if (newType === DiscountType.N_X_M && formData.discountType === DiscountType.BOGO) {
                    setFormData({ ...formData, discountType: newType, requiredQuantity: '', rewardQuantity: '' });
                  } else {
                    setFormData({ ...formData, discountType: newType });
                  }
                }}
              >
                <option value={DiscountType.PERCENTAGE}>Porcentaje (%)</option>
                <option value={DiscountType.FIXED_AMOUNT}>Monto Fijo (S/)</option>
                <option value={DiscountType.N_X_M}>Lleva N Paga M (NxM)</option>
                <option value={DiscountType.BOGO}>Lleva 2 Paga 1 (BOGO)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Valor / Descuento</label>
              <input
                required={formData.discountType !== DiscountType.N_X_M && formData.discountType !== DiscountType.BOGO}
                type="number"
                min="0"
                step="0.1"
                placeholder={formData.discountType === DiscountType.PERCENTAGE ? 'Ej. 20' : 'Ej. 15.00'}
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.discountValue}
                onChange={e => setFormData({ ...formData, discountValue: e.target.value })}
                disabled={formData.discountType === DiscountType.N_X_M || formData.discountType === DiscountType.BOGO}
              />
            </div>

            {(formData.discountType === DiscountType.N_X_M || formData.discountType === DiscountType.BOGO) && (
              <>
                <div>
                  <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Lleva (Cant. Requerida)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    placeholder="Ej. 3"
                    className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black disabled:opacity-50 disabled:bg-surface-container"
                    value={formData.requiredQuantity}
                    onChange={e => setFormData({ ...formData, requiredQuantity: e.target.value })}
                    disabled={formData.discountType === DiscountType.BOGO}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Regalo (Cant. Descontada)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    placeholder="Ej. 1"
                    className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black disabled:opacity-50 disabled:bg-surface-container"
                    value={formData.rewardQuantity}
                    onChange={e => setFormData({ ...formData, rewardQuantity: e.target.value })}
                    disabled={formData.discountType === DiscountType.BOGO}
                  />
                </div>
              </>
            )}
            <div>
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Inicio</label>
              <div className="relative">
                <DatePicker
                  selected={formData.startDate ? new Date(formData.startDate) : null}
                  onChange={(date: Date | null) => setFormData({ ...formData, startDate: date ? date.toISOString() : '' })}
                  showTimeSelect
                  timeFormat="HH:mm"
                  timeIntervals={15}
                  timeCaption="Hora"
                  dateFormat="dd/MM/yyyy HH:mm"
                  locale="es"
                  withPortal
                  className="w-full bg-surface-container-lowest border border-outline-variant p-3 pr-10 text-sm focus:outline-none focus:border-black"
                  placeholderText="dd/mm/aaaa --:--"
                  wrapperClassName="w-full block"
                  portalId="root"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">
                  calendar_month
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Fin</label>
              <div className="relative">
                <DatePicker
                  selected={formData.endDate ? new Date(formData.endDate) : null}
                  onChange={(date: Date | null) => setFormData({ ...formData, endDate: date ? date.toISOString() : '' })}
                  showTimeSelect
                  timeFormat="HH:mm"
                  timeIntervals={15}
                  timeCaption="Hora"
                  dateFormat="dd/MM/yyyy HH:mm"
                  locale="es"
                  withPortal
                  className="w-full bg-surface-container-lowest border border-outline-variant p-3 pr-10 text-sm focus:outline-none focus:border-black"
                  placeholderText="dd/mm/aaaa --:--"
                  wrapperClassName="w-full block"
                  portalId="root"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">
                  calendar_month
                </span>
              </div>
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">Alcance (Aplicar a)</label>
              <select
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.targetType}
                onChange={e => setFormData({ ...formData, targetType: e.target.value as PromotionTargetType, targetIds: e.target.value === PromotionTargetType.CATALOG ? (catalogs?.[0]?.id.toString() || '') : '' })}
              >
                <option value={PromotionTargetType.ALL_PRODUCTS}>Toda la tienda</option>
                <option value={PromotionTargetType.CATALOG}>Catálogo Completo (Departamento)</option>
                <option value={PromotionTargetType.CATEGORY}>Categoría específica</option>
                <option value={PromotionTargetType.PRODUCT}>Producto específico</option>
              </select>
            </div>
            
            {formData.targetType !== PromotionTargetType.ALL_PRODUCTS && (
              <div className="col-span-1">
                <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
                  Seleccionar {formData.targetType === PromotionTargetType.CATEGORY ? 'Categorías' : formData.targetType === PromotionTargetType.CATALOG ? 'Catálogos' : 'Productos'}
                </label>
                
                <div className="relative mb-2 w-full">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[16px]">search</span>
                  <input 
                    type="text" 
                    placeholder={formData.targetType === PromotionTargetType.CATEGORY ? 'Buscar categoría...' : 'Buscar producto...'} 
                    value={targetSearchTerm}
                    onChange={(e) => setTargetSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-outline-variant bg-white text-xs font-headline focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div className="w-full bg-surface-container-lowest border border-outline-variant p-3 max-h-48 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-2">
                  {formData.targetType === PromotionTargetType.CATEGORY && categories?.filter(c => c.name.toLowerCase().includes(targetSearchTerm.toLowerCase())).map(category => (
                    <label key={category.id} className="flex items-center gap-2 cursor-pointer hover:bg-surface-container/50 p-1 rounded">
                      <input 
                        type="checkbox"
                        checked={formData.targetIds.split(',').map(v => v.trim()).includes(category.id.toString())}
                        onChange={() => handleCheckboxChange(category.id)}
                        className="accent-black w-4 h-4 cursor-pointer"
                      />
                      <span className="text-sm font-headline">{category.name}</span>
                    </label>
                  ))}
                  {formData.targetType === PromotionTargetType.PRODUCT && products?.filter(p => p.name.toLowerCase().includes(targetSearchTerm.toLowerCase()) || p.code.toLowerCase().includes(targetSearchTerm.toLowerCase())).map(product => (
                    <label key={product.id} className="flex items-center gap-2 cursor-pointer hover:bg-surface-container/50 p-1 rounded">
                      <input 
                        type="checkbox"
                        checked={formData.targetIds.split(',').map(v => v.trim()).includes(product.id.toString())}
                        onChange={() => handleCheckboxChange(product.id)}
                        className="accent-black w-4 h-4 cursor-pointer"
                      />
                      <span className="text-sm font-headline truncate" title={product.name}>{product.name}</span>
                    </label>
                  ))}
                  
                  {((formData.targetType === PromotionTargetType.CATEGORY && (!categories || categories.length === 0)) ||
                    (formData.targetType === PromotionTargetType.PRODUCT && (!products || products.length === 0))) && (
                    <div className="col-span-2 text-xs text-secondary italic py-2">
                      No hay elementos registrados.
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {formData.targetType === PromotionTargetType.CATALOG && (
              <div className="col-span-2">
                <label className="block text-[10px] font-headline font-bold text-[#160000] uppercase tracking-widest mb-2">
                  Seleccionar Catálogo
                </label>
                <select
                  required
                  className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                  value={formData.targetIds}
                  onChange={e => setFormData({ ...formData, targetIds: e.target.value })}
                >
                  {catalogs?.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
          
          <div className="pt-6 border-t border-outline-variant">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'GUARDANDO...' : (editingPromotion ? 'GUARDAR CAMBIOS' : 'CREAR PROMOCIÓN')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
