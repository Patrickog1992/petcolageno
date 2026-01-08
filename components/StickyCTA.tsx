import React from 'react';

interface StickyCTAProps {
  onCtaClick: () => void;
}

const StickyCTA: React.FC<StickyCTAProps> = ({ onCtaClick }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 md:hidden">
      <div className="flex flex-col items-center">
         <p className="text-xs text-slate-500 mb-1 line-through">R$ 495,00 em bônus grátis</p>
         <button 
          onClick={onCtaClick}
          className="w-full max-w-sm bg-green-500 text-white font-bold py-3 rounded-full shadow-md animate-pulse uppercase tracking-wider text-sm"
         >
            QUERO AGORA POR R$ 37,00
         </button>
      </div>
    </div>
  );
};

export default StickyCTA;