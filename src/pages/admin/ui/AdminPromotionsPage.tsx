import { useState } from 'react';
import { 
  useGetAllAdminPromotionsQuery, 
  useDeletePromotionMutation,
  type Promotion,
  DiscountType 
} from '../../../entities/marketing/promotions/api/promotionsApi';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { CreatePromotionModal } from '../../../features/admin-promotions/ui/CreatePromotionModal';

export const AdminPromotionsPage = () => {
  const { data: promotions = [], isLoading } = useGetAllAdminPromotionsQuery();
  const [deletePromotion] = useDeletePromotionMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [promotionToDelete, setPromotionToDelete] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDeleteClick = (id: number) => {
    setPromotionToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!promotionToDelete) return;
    try {
      await deletePromotion(promotionToDelete).unwrap();
      setShowDeleteModal(false);
      setPromotionToDelete(null);
    } catch (err: unknown) {
      const errorData = (err as { data?: { message?: string } })?.data;
      setErrorMsg(errorData?.message || 'Hubo un error al eliminar la promoción.');
      setShowDeleteModal(false);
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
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
        {errorMsg && (
          <div className="bg-error/10 border-b border-error text-error px-6 py-4 text-sm font-bold flex justify-between items-center">
            <span>{errorMsg}</span>
            <button onClick={() => setErrorMsg(null)} className="material-symbols-outlined text-sm hover:opacity-70">close</button>
          </div>
        )}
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
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-max">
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
                    {promo.discountType === DiscountType.PERCENTAGE && `${promo.discountValue}%`}
                    {promo.discountType === DiscountType.FIXED_AMOUNT && `S/ ${promo.discountValue.toFixed(2)}`}
                    {promo.discountType === DiscountType.BOGO && `Lleva 2 Paga 1`}
                    {promo.discountType === DiscountType.N_X_M && promo.requiredQuantity && promo.rewardQuantity && `Lleva ${promo.requiredQuantity} Paga ${promo.requiredQuantity - promo.rewardQuantity}`}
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
                        onClick={() => handleDeleteClick(promo.id)}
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
        </div>
        )}
      </div>

      {isModalOpen && (
        <CreatePromotionModal 
          onClose={handleCloseModal} 
          editingPromotion={editingPromotion}
        />
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR PROMOCIÓN?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente esta promoción? Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-4 justify-end">
              <button 
                type="button" 
                onClick={() => setShowDeleteModal(false)}
                className="px-6 py-3 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors"
              >
                CANCELAR
              </button>
              <button 
                type="button" 
                onClick={confirmDelete}
                className="px-6 py-3 bg-error text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-error/90 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">delete_forever</span>
                SÍ, ELIMINAR
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
