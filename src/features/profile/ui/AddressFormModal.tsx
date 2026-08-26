import { useState, useEffect } from 'react';
import type { Address, AddressRequest } from '../../../entities/profile/model/profile.types';
import { useCreateAddressMutation, useUpdateAddressMutation } from '../../../entities/profile/api/profileApi';

interface AddressFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  addressToEdit?: Address | null;
}

export function AddressFormModal({ isOpen, onClose, addressToEdit }: AddressFormModalProps) {
  const [formData, setFormData] = useState<AddressRequest>({
    street: '',
    district: '',
    city: '',
    state: '',
    country: 'Perú',
    zip_code: '',
    references: '',
    is_default: false,
  });

  const [createAddress, { isLoading: isCreating }] = useCreateAddressMutation();
  const [updateAddress, { isLoading: isUpdating }] = useUpdateAddressMutation();

  useEffect(() => {
    if (addressToEdit) {
      // eslint-disable-next-line
      setFormData({
        street: addressToEdit.street,
        district: addressToEdit.district || '',
        city: addressToEdit.city,
        state: addressToEdit.state,
        country: addressToEdit.country || 'Perú',
        zip_code: addressToEdit.zip_code || '',
        references: addressToEdit.references || '',
        is_default: addressToEdit.is_default || false,
      });
    } else {
      setFormData({
        street: '',
        district: '',
        city: '',
        state: '',
        country: 'Perú',
        zip_code: '',
        references: '',
        is_default: false,
      });
    }
  }, [addressToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (addressToEdit) {
        await updateAddress({ id: addressToEdit.id, payload: formData }).unwrap();
      } else {
        await createAddress(formData).unwrap();
      }
      onClose();
    } catch (err) {
      console.error('Failed to save address:', err);
      alert('Error al guardar la dirección. Intenta nuevamente.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const isSubmitting = isCreating || isUpdating;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={!isSubmitting ? onClose : undefined} 
      />
      
      {/* Modal */}
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose} 
          disabled={isSubmitting}
          className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface transition-colors disabled:opacity-50"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <h2 className="serif-display text-3xl font-bold mb-8 text-on-surface">
          {addressToEdit ? 'Editar Dirección' : 'Añadir Nueva Dirección'}
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Calle / Avenida <span className="text-error">*</span></label>
            <input 
              required 
              type="text" 
              name="street" 
              value={formData.street} 
              onChange={handleChange} 
              placeholder="Ej. Av. España 1642"
              className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Ciudad <span className="text-error">*</span></label>
              <input 
                required 
                type="text" 
                name="city" 
                value={formData.city} 
                onChange={handleChange} 
                placeholder="Ej. Trujillo"
                className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Departamento <span className="text-error">*</span></label>
              <input 
                required 
                type="text" 
                name="state" 
                value={formData.state} 
                onChange={handleChange} 
                placeholder="Ej. La Libertad"
                className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Distrito <span className="text-error">*</span></label>
              <input 
                required
                type="text" 
                name="district" 
                value={formData.district} 
                onChange={handleChange} 
                placeholder="Ej. Víctor Larco Herrera"
                className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Código Postal</label>
              <input 
                type="text" 
                name="zip_code" 
                value={formData.zip_code} 
                onChange={handleChange} 
                placeholder="Ej. 13001"
                className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold tracking-wide uppercase text-secondary">Referencias (Opcional)</label>
            <input 
              type="text" 
              name="references" 
              value={formData.references} 
              onChange={handleChange} 
              placeholder="Ej. Frente al parque, puerta verde..."
              className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer group mt-2">
            <input 
              type="checkbox" 
              name="is_default" 
              checked={formData.is_default} 
              onChange={handleChange} 
              className="w-5 h-5 rounded border-outline-variant text-[#ff3523] focus:ring-[#ff3523] transition-colors"
            />
            <span className="text-sm font-medium text-on-surface-variant group-hover:text-on-surface transition-colors">
              Establecer como mi dirección principal
            </span>
          </label>
          
          <div className="flex justify-end gap-4 mt-8">
            <button 
              type="button" 
              onClick={onClose}
              disabled={isSubmitting}
              className="px-8 py-3 text-sm font-bold tracking-widest uppercase text-secondary hover:text-primary transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-10 py-3 bg-[#ff3523] hover:bg-[#930100] text-white text-sm font-bold tracking-[0.2em] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-lg flex items-center gap-2 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
            >
              {isSubmitting && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
              {addressToEdit ? 'Guardar Cambios' : 'Añadir Dirección'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
