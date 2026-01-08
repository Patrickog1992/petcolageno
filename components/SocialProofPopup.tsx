import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const recentPurchases = [
  { name: "Maria S.", city: "São Paulo, SP" },
  { name: "João P.", city: "Curitiba, PR" },
  { name: "Ana L.", city: "Belo Horizonte, MG" },
  { name: "Carlos M.", city: "Rio de Janeiro, RJ" },
  { name: "Fernanda K.", city: "Porto Alegre, RS" },
  { name: "Ricardo J.", city: "Brasília, DF" },
  { name: "Patrícia B.", city: "Salvador, BA" },
  { name: "Roberto A.", city: "Campinas, SP" },
  { name: "Juliana M.", city: "Florianópolis, SC" },
  { name: "Lucas R.", city: "Recife, PE" }
];

const SocialProofPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleNext = () => {
      // Random delay between 8 and 15 seconds
      const delay = Math.random() * 7000 + 8000; 
      
      timeoutId = setTimeout(() => {
        setIsVisible(true);
        
        // Hide after 4 seconds
        setTimeout(() => {
          setIsVisible(false);
          // Prepare next index
          setCurrentIndex((prev) => (prev + 1) % recentPurchases.length);
          // Schedule next appearance
          scheduleNext();
        }, 4000);
      }, delay);
    };

    // Initial short delay
    setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
        scheduleNext();
      }, 4000);
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5 }}
          className="fixed top-4 right-2 z-50 bg-white/95 backdrop-blur-sm rounded-md shadow-md border-l-2 border-green-500 p-2 max-w-[200px] flex items-center gap-2"
        >
          <div className="bg-green-100 p-1 rounded-full flex-shrink-0">
            <CheckCircle className="w-3 h-3 text-green-600" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-800 leading-tight">
              {recentPurchases[currentIndex].name} de {recentPurchases[currentIndex].city}
            </p>
            <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
              acabou de receber a fórmula
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProofPopup;