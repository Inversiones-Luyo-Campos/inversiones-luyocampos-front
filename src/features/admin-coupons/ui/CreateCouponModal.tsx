import { useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale/es';

registerLocale('es', es);
import { useCreateCouponMutation, useUpdateCouponMutation } from '../../../entities/marketing/coupons/api/couponsApi';
import type { DiscountType, Coupon } from '../../../entities/marketing/coupons/model/types';

interface CreateCouponModalProps {
  onClose: () => void;
  couponToEdit?: Coupon;
}

export const CreateCouponModal = ({ onClose, couponToEdit }: CreateCouponModalProps) => {
  const [createCoupon, { isLoading: isCreating }] = useCreateCouponMutation();
  const [updateCoupon, { isLoading: isUpdating }] = useUpdateCouponMutation();
  const isLoading = isCreating || isUpdating;
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    code: couponToEdit?.code || '',
    description: couponToEdit?.description || '',
    type: (couponToEdit?.discountType || 'PERCENTAGE') as DiscountType,
    discount_value: couponToEdit?.discountValue?.toString() || '',
    start_date: couponToEdit?.startDate ? new Date(couponToEdit.startDate).toISOString().split('T')[0] : '',
    end_date: couponToEdit?.endDate ? new Date(couponToEdit.endDate).toISOString().split('T')[0] : '',
    usage_limit: couponToEdit?.usageLimit?.toString() || '',
    minimum_purchase_amount: couponToEdit?.minimumPurchaseAmount?.toString() || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErrorMsg(null);
      const payload = {
        code: formData.code.toUpperCase(),
        description: formData.description || undefined,
        discountType: formData.type,
        discountValue: Number(formData.discount_value),
        startDate: new Date(formData.start_date).toISOString(),
        endDate: new Date(formData.end_date).toISOString(),
        usageLimit: formData.usage_limit ? Number(formData.usage_limit) : undefined,
        minimumPurchaseAmount: formData.minimum_purchase_amount ? Number(formData.minimum_purchase_amount) : undefined,
      };

      if (couponToEdit) {
        await updateCoupon({ id: couponToEdit.id, payload }).unwrap();
      } else {
        await createCoupon(payload).unwrap();
      }
      onClose();
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      setErrorMsg(error.data?.message || 'Error al crear el cupón');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto py-10">
      <div className="bg-white p-8 max-w-xl w-full shadow-2xl border-t-4 border-black relative max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button onClick={onClose} className="absolute top-6 right-6 text-secondary hover:text-black transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h3 className="text-xl font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">
          {couponToEdit ? 'EDITAR CUPÓN' : 'NUEVO CUPÓN'}
        </h3>
        <p className="text-xs text-secondary mb-6 leading-relaxed">
          {couponToEdit ? 'Modifica las reglas de tu código de descuento.' : 'Define las reglas para tu código de descuento.'}
        </p>

        {errorMsg && (
          <div className="bg-error/10 border-l-4 border-error text-error px-4 py-2 mb-6 text-[11px] font-bold uppercase tracking-wide">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Código (Ej. VERANO20)</label>
              <input
                required
                type="text"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black uppercase"
                value={formData.code}
                onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Descripción (Opcional)</label>
              <input
                type="text"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Tipo de Descuento</label>
              <select
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value as DiscountType })}
              >
                <option value="PERCENTAGE">Porcentaje (%)</option>
                <option value="FIXED_AMOUNT">Monto Fijo (S/)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Valor</label>
              <input
                required
                type="number"
                min="0"
                step="0.1"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.discount_value}
                onChange={e => setFormData({ ...formData, discount_value: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Inicio</label>
              <div className="relative">
                <DatePicker
                  selected={formData.start_date ? new Date(formData.start_date) : null}
                  onChange={(date: Date | null) => setFormData({ ...formData, start_date: date ? date.toISOString() : '' })}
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
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Fin</label>
              <div className="relative">
                <DatePicker
                  selected={formData.end_date ? new Date(formData.end_date) : null}
                  onChange={(date: Date | null) => setFormData({ ...formData, end_date: date ? date.toISOString() : '' })}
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
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Límite de Usos (Opcional)</label>
              <input
                type="number"
                min="1"
                placeholder="Ej. 100"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.usage_limit}
                onChange={e => setFormData({ ...formData, usage_limit: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-headline font-bold uppercase tracking-widest mb-2">Monto Mín. (Opcional)</label>
              <input
                type="number"
                min="0"
                step="0.1"
                placeholder="S/ 50.00"
                className="w-full bg-surface-container-lowest border border-outline-variant p-3 text-sm focus:outline-none focus:border-black"
                value={formData.minimum_purchase_amount}
                onChange={e => setFormData({ ...formData, minimum_purchase_amount: e.target.value })}
              />
            </div>
          </div>
          
          <div className="pt-6 border-t border-outline-variant">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black/80 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'GUARDANDO...' : (couponToEdit ? 'GUARDAR CAMBIOS' : 'CREAR CUPÓN')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
