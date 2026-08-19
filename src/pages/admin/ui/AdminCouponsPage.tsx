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
  const [couponToEdit, setCouponToEdit] = useState<Coupon | null>(null);

  const handleOpenModal = (coupon?: Coupon) => {
    setCouponToEdit(coupon || null);
    setIsModalOpen(true);
  };

  const handleToggleStatus = async (id: number, currentStatus: boolean) => {
    try {
      await updateStatus({ id, is_active: !currentStatus }).unwrap();
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Error al actualizar el estado');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar este cupón?')) {
      try {
        await deleteCoupon(id).unwrap();
      } catch (err: unknown) {
        console.error('Failed to delete', err);
        const error = err as { data?: { message?: string } };
        alert(error.data?.message || 'Error al eliminar cupón');
      }
    }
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
      <div className="flex justify-between items-end mb-8">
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

      <div className="bg-white border border-outline-variant">
        <table className="w-full text-left border-collapse">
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
                        onClick={() => handleDelete(coupon.id)}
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
    </AdminLayout>
  );
};
