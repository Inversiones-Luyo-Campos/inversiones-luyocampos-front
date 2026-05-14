import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

export const ProfilePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f9] selection:bg-[#ff3523] selection:text-white">
      <Header />
      <main className="flex flex-col flex-grow px-12 py-32 mt-20 max-w-[1920px] mx-auto w-full">
        <h1 className="mb-12 text-4xl font-bold tracking-tight lg:text-5xl font-serif text-[#160000]">MI PERFIL</h1>
        <div className="bg-white p-8 shadow-sm">
          <p className="text-[#476083] font-medium">Bienvenido a tu perfil. Aquí podrás gestionar tu cuenta.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
