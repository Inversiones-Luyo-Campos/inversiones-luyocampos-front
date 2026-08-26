import { useState } from 'react';
import { 
  useGetCouponsQuery, 
  useUpdateCouponStatusMutation, 
  useDeleteCouponMutation 
} from '../../../entities/marketing/coupons/api/couponsApi';
import { CreateCouponModal } from '../../../features/admin-coupons/ui/CreateCouponModal';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import type { Coupon } from '../../../entities/marketing/coupons/model/types';

export const AdminCouponsPage = () => {
  const { data: coupons = [], isLoading } = useGetCouponsQuery();
  const [updateStatus] = useUpdateCouponStatusMutation();
  const [deleteCoupon] = useDeleteCouponMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [couponToEdit, setCouponToEdit] = useState<Coupon | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [couponToDelete, setCouponToDelete] = useState<number | null>(null);

  const handleOpenModal = (coupon?: Coupon) => {
    setCouponToEdit(coupon);
    setIsModalOpen(true);
  };

  const handleToggleStatus = async (id: number, currentStatus: boolean) => {
    try {
      setErrorMsg(null);
      await updateStatus({ id, is_active: !currentStatus }).unwrap();
    } catch {
      setErrorMsg('Error al actualizar el estado del cupón.');
    }
  };

  const confirmDelete = async () => {
    if (!couponToDelete) return;
    try {
      setErrorMsg(null);
      await deleteCoupon(couponToDelete).unwrap();
      setCouponToDelete(null);
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      setErrorMsg(error.data?.message || 'Error al eliminar cupón');
      setCouponToDelete(null);
    }
  };

  const handleDeleteClick = (id: number) => {
    setCouponToDelete(id);
  };

  if (isLoading) return (
    <AdminLayout>
      <div className="p-8 text-center text-secondary text-sm font-bold tracking-widest uppercase">
        Cargando Cupones...
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#160000] uppercase">
            Gestión de Cupones
          </h1>
          <p className="text-sm text-secondary font-medium tracking-wide mt-1">
            Administra los códigos de descuento para tus clientes.
          </p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-black text-white px-6 py-3 text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-black/80 transition-colors flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          NUEVO CUPÓN
        </button>
      </div>

      {errorMsg && (
        <div className="bg-error/10 border-l-4 border-error text-error px-4 py-3 mb-6 text-[11px] font-bold uppercase tracking-wide flex justify-between items-center">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="text-error hover:text-error/70">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      <div className="bg-white border border-outline-variant w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-max">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-lowest">
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">CÓDIGO</th>
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">DESCUENTO</th>
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">VIGENCIA</th>
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">USOS</th>
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest">ESTADO</th>
              <th className="px-6 py-4 text-[10px] font-headline font-bold text-secondary uppercase tracking-widest text-right">ACCIONES</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm text-[#160000]">{coupon.code}</p>
                    {coupon.description && <p className="text-[10px] text-secondary mt-1">{coupon.description}</p>}
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-sm text-[#ff3523]">
                    {coupon.discountType === 'PERCENTAGE' ? `${coupon.discountValue}%` : `S/ ${Number(coupon.discountValue || 0).toFixed(2)}`}
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-secondary uppercase">
                    {new Date(coupon.startDate).toLocaleDateString()} - {new Date(coupon.endDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-secondary">
                    {coupon.timesUsed} / {coupon.usageLimit || '∞'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${coupon.isActive ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                      {coupon.isActive ? 'ACTIVO' : 'INACTIVO'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleToggleStatus(coupon.id, coupon.isActive)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${coupon.isActive ? 'bg-surface-container-highest text-secondary hover:text-[#160000]' : 'bg-success/10 text-success hover:bg-success hover:text-white'}`}
                        title={coupon.isActive ? 'Pausar cupón' : 'Activar cupón'}
                      >
                        <span className="material-symbols-outlined text-[16px]">{coupon.isActive ? 'pause' : 'play_arrow'}</span>
                      </button>
                      <button 
                        onClick={() => handleOpenModal(coupon)}
                        className="w-8 h-8 rounded-full flex items-center justify-center bg-surface-container-highest text-secondary hover:bg-black hover:text-white transition-colors"
                        title="Editar cupón"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(coupon.id)}
                        className="w-8 h-8 rounded-full flex items-center justify-center bg-error/10 text-error hover:bg-error hover:text-white transition-colors"
                        title="Eliminar cupón"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!coupons || coupons.length === 0) && (
              <tr>
                <td colSpan={6} className="p-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <span className="material-symbols-outlined text-6xl text-outline mb-4">loyalty</span>
                    <p className="font-headline font-bold text-secondary uppercase tracking-widest text-sm mb-2">No hay cupones registrados</p>
                    <p className="text-xs text-secondary/70">Crea un nuevo cupón para ofrecer descuentos.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <CreateCouponModal onClose={() => setIsModalOpen(false)} couponToEdit={couponToEdit} />
      )}

      {couponToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-sm w-full shadow-2xl border-t-4 border-error relative">
            <h3 className="text-lg font-headline font-bold text-[#160000] mb-2 uppercase tracking-tighter">Eliminar Cupón</h3>
            <p className="text-sm text-secondary mb-8">¿Estás seguro de que deseas eliminar este cupón? Esta acción no se puede deshacer.</p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setCouponToDelete(null)}
                className="px-6 py-2 text-xs font-bold text-secondary hover:text-black transition-colors uppercase tracking-widest"
              >
                Cancelar
              </button>
              <button 
                onClick={confirmDelete}
                className="bg-error text-white px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-error/90 transition-colors shadow-lg shadow-error/20"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
