import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { ProfileSidebar } from '../../../widgets/profile/ui/ProfileSidebar';
import { PersonalDataSection } from '../../../features/profile/ui/PersonalDataSection';
import { PaymentMethodsSection } from '../../../features/profile/ui/PaymentMethodsSection';
import { AddressesSection } from '../../../features/profile/ui/AddressesSection';
import { useGetProfileQuery } from '../../../entities/profile/api/profileApi';

export function ProfilePage() {
  const { data: profile } = useGetProfileQuery();

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface selection:bg-on-primary-container selection:text-white font-body">
      <Header />
      
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-[1440px] w-full mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <ProfileSidebar />
          
          <div className="flex-1">
            <header className="mb-16">
              <h1 className="serif-display text-5xl md:text-7xl font-bold tracking-tighter text-on-surface mb-4 uppercase">MI CUENTA</h1>
              <p className="font-body text-lg text-on-secondary-fixed-variant font-light">
                Hola, {profile?.fullName?.split(' ')[0] || 'Cliente'}. Bienvenido a tu cuenta personal
              </p>
            </header>
            
            <div className="flex flex-col gap-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                
                {/* Perfil & Pagos */}
                <div className="flex flex-col gap-12">
                  <PersonalDataSection />
                  <PaymentMethodsSection />
                </div>
                
                {/* Direcciones */}
                <AddressesSection />
                
              </div>
              
              {/* Asymmetric Decorative Card (Brand Story/Visual) */}
              <section className="h-96 relative group overflow-hidden rounded-lg">
                <img 
                  alt="Atelier Visual" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkF1KqGfJdB5Zhznwpcx4VMoXNatTcougU39d9ryyf_sxIASDy1uGiVnS6wLjfZo5PNJAYZQqFfm43c28zIJI1YHItVj7XalLbMVbXnXUHMSoksoDvzzZryWUNlb5RVJfVu7SSJoTG88Td3K49LFj687X4zsbSbwk3sYcpzLIRABlyjgPIGsYr1-Tz2QAmei6-1YbYpSar83W-7Yu3LlGCvB6h8aWrMg0qEJhNHHVsT6HDjvmYkLwjrSNvU2N3x31q0zO_rzmUykg" 
                />
                <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-500"></div>
                <div className="absolute inset-0 p-12 flex flex-col justify-end text-white">
                  <div className="max-w-xl">
                    <h4 className="serif-display text-4xl mb-4 italic">Diseño y calidad en cada prenda.</h4>
                    <p className="font-body text-sm uppercase tracking-[0.3em] opacity-80">Explora la nueva colección textil</p>
                  </div>
                </div>
              </section>
              
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
