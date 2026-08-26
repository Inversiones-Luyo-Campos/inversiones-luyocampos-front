import { useState } from 'react';
import { useGetAddressesQuery, useDeleteAddressMutation } from '../../../entities/profile/api/profileApi';
import { AddressFormModal } from './AddressFormModal';
import type { Address } from '../../../entities/profile/model/profile.types';

export function AddressesSection() {
  const { data: addresses = [], isLoading } = useGetAddressesQuery();
  const [deleteAddress] = useDeleteAddressMutation();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addressToEdit, setAddressToEdit] = useState<Address | null>(null);

  const handleEdit = (address: Address) => {
    setAddressToEdit(address);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setAddressToEdit(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta dirección?')) {
      try {
        await deleteAddress(id).unwrap();
      } catch (err) {
        console.error('Error al eliminar la dirección', err);
        alert('Error al eliminar la dirección');
      }
    }
  };

  return (
    <div className="flex flex-col gap-12">
      <div>
        <div className="flex justify-between items-end mb-6 border-b border-outline-variant/20 pb-4">
          <h3 className="serif-display text-2xl text-on-surface">Direcciones</h3>
          <button onClick={handleAddNew} className="text-xs uppercase tracking-widest font-semibold text-on-primary-container hover:text-primary transition-colors">
            Añadir Nueva
          </button>
        </div>
        
        {isLoading ? (
          <div className="text-sm text-secondary">Cargando direcciones...</div>
        ) : addresses.length === 0 ? (
          <div className="text-sm text-secondary">No tienes direcciones guardadas.</div>
        ) : (
          <div className="flex flex-col gap-6 font-body text-sm text-on-surface-variant">
            {addresses.map((addr) => (
              <div key={addr.id} className="p-4 border border-outline-variant/30 rounded-lg hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-on-surface font-semibold text-base">{addr.references || 'Mi Dirección'}</span>
                  {addr.is_default && (
                    <span className="bg-surface-container text-secondary text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full">
                      Predeterminada
                    </span>
                  )}
                </div>
                <p className="font-body text-xs text-on-surface-variant uppercase tracking-widest leading-relaxed">
                  {addr.street}, {addr.district ? `${addr.district}, ` : ''}{addr.city}, {addr.state}{addr.zip_code ? ` - ${addr.zip_code}` : ''}
                </p>
                <div className="flex gap-4 mt-4">
                  <button onClick={() => handleEdit(addr)} className="text-xs uppercase tracking-widest font-semibold text-secondary hover:text-on-surface transition-colors">
                    Editar
                  </button>
                  <button onClick={() => handleDelete(addr.id)} className="text-xs uppercase tracking-widest font-semibold text-error/80 hover:text-error transition-colors">
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddressFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        addressToEdit={addressToEdit} 
      />
    </div>
  );
}
