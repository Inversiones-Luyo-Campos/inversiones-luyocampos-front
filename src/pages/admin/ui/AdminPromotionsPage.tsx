import { useState } from 'react';
import { 
  useGetAllAdminPromotionsQuery, 
  useDeletePromotionMutation,
  type Promotion 
} from '../../../entities/marketing/promotions/api/promotionsApi';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { CreatePromotionModal } from '../../../features/admin-promotions/ui/CreatePromotionModal';

export const AdminPromotionsPage = () => {
  const { data: promotions = [], isLoading } = useGetAllAdminPromotionsQuery();
  const [deletePromotion] = useDeletePromotionMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta promoción? Esta acción no se puede deshacer.')) {
      try {
        await deletePromotion(id).unwrap();
      } catch (err) {
        console.error('Error al eliminar la promoción', err);
        alert('Hubo un error al eliminar la promoción.');
      }
    }
  };

  const openEditModal = (promo: Promotion) => {
    setEditingPromotion(promo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingPromotion(null);
    setIsModalOpen(false);
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#160000] uppercase">
            Promociones
          </h1>
          <p className="text-sm text-secondary font-medium tracking-wide mt-1">
            Gestiona las ofertas y descuentos activos en la tienda.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-white px-6 py-3 text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-black/80 transition-colors flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          NUEVA PROMOCIÓN
        </button>
      </div>

      <div className="bg-white border border-outline-variant">
        {isLoading ? (
          <div className="p-8 text-center text-secondary text-sm font-bold tracking-widest uppercase">
            Cargando Promociones...
          </div>
        ) : promotions.length === 0 ? (
          <div className="p-16 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">local_offer</span>
            <p className="font-headline font-bold text-secondary uppercase tracking-widest text-sm mb-2">No hay promociones activas</p>
            <p className="text-xs text-secondary/70">Crea una nueva campaña para impulsar tus ventas.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-lowest">
                <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">NOMBRE</th>
                <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">DESCUENTO</th>
                <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">ALCANCE</th>
                <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">ESTADO</th>
                <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest text-right">ACCIONES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {promotions.map((promo) => (
                <tr key={promo.id} className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm text-[#160000]">{promo.name}</p>
                    <p className="text-[10px] text-secondary mt-1">{promo.description}</p>
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-sm text-[#ff3523]">
                    {promo.discountType === 'PERCENTAGE' ? `${promo.discountValue}%` : `S/ ${promo.discountValue.toFixed(2)}`}
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-secondary uppercase">
                    {promo.targetType.replace('_', ' ')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${promo.isActive ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                      {promo.isActive ? 'ACTIVA' : 'INACTIVA'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => openEditModal(promo)}
                        className="w-8 h-8 rounded-full flex items-center justify-center bg-surface-container-highest text-secondary hover:text-[#160000] transition-colors"
                        title="Editar promoción"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                      </button>
                      <button 
                        onClick={() => handleDelete(promo.id)}
                        className="w-8 h-8 rounded-full flex items-center justify-center bg-error/10 text-error hover:bg-error hover:text-white transition-colors"
                        title="Eliminar promoción"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && (
        <CreatePromotionModal 
          onClose={handleCloseModal} 
          editingPromotion={editingPromotion}
        />
      )}
    </AdminLayout>
  );
};
