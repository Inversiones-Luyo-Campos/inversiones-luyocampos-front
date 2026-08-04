import { AdminLayout } from '@/shared/ui/AdminLayout';
import { ReviewsTable } from '@/features/admin-reviews/ui/ReviewsTable';

export const AdminReviewsPage = () => {
  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold text-black uppercase tracking-tighter mb-2">MODERACIÓN DE RESEÑAS</h2>
          <p className="text-sm font-headline text-secondary uppercase tracking-widest">
            GESTIÓN DE OPINIONES DE CLIENTES
          </p>
        </div>
      </div>
      
      <ReviewsTable />
    </AdminLayout>
  );
};
