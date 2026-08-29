import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { LoginForm } from '../../../features/auth/ui/LoginForm';

export const LoginPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f9] selection:bg-[#ff3523] selection:text-white">
      <Header />
      <main className="flex items-center justify-center flex-grow px-4 md:px-6 py-32 mt-20 overflow-hidden w-full max-w-[100vw]">
        <LoginForm />
      </main>
      <Footer />
    </div>
  );
};
