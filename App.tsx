import React, { useState } from 'react';
import SalesPage from './components/SalesPage';
import StickyCTA from './components/StickyCTA';
import CheckoutFlow from './components/CheckoutFlow';
import SocialProofPopup from './components/SocialProofPopup';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const today = new Date().toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const openCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-['Poppins']">
      <div className="w-full bg-red-600 text-white text-center py-3 px-4 text-sm md:text-base font-medium leading-tight relative z-30">
        Por exigência da indústria farmacêutica veterinária este site será removido do ar no dia <span className="text-yellow-300 font-bold">{today}</span>. Aproveite enquanto está no ar
      </div>
      
      <SalesPage onCtaClick={openCheckout} />
      <StickyCTA onCtaClick={openCheckout} />
      
      <SocialProofPopup />
      <CheckoutFlow isOpen={isCheckoutOpen} onClose={closeCheckout} />
    </div>
  );
}