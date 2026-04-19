import React from 'react';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f9]">
      <Header />
      <main className="flex-grow flex items-center justify-center pt-32 pb-20 px-8 text-center">
        <div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight lg:text-6xl font-serif text-[#160000]">
            PÁGINA PRINCIPAL
          </h1>
          <p className="text-[#476083] uppercase tracking-widest text-sm font-medium">
            (Mock en Construcción)
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
