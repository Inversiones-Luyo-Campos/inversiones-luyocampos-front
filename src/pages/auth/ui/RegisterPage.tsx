import React from 'react';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { RegisterForm } from '../../../features/auth/ui/RegisterForm';

export const RegisterPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f3f3f4] selection:bg-[#ff3523] selection:text-white">
      <Header />
      <main className="flex items-center justify-center flex-grow px-4 py-32 mt-20">
        <RegisterForm />
      </main>
      <Footer />
    </div>
  );
};
