import React, { useState, useEffect } from 'react';
import { Dog, Cat, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutFlow: React.FC<CheckoutFlowProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [petWeight, setPetWeight] = useState('');
  const [loadingMessage, setLoadingMessage] = useState('Iniciando análise...');

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setPetName('');
      setPetBreed('');
      setPetWeight('');
    }
  }, [isOpen]);

  const handleCalculate = () => {
    if (!petName || !petBreed || !petWeight) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    setStep('loading');
    
    // Sequence of loading messages
    const messages = [
      "Analisando perfil do seu pet...",
      `Calculando dosagem ideal para ${petWeight}kg...`,
      "Verificando compatibilidade da raça...",
      "Otimizando a absorção do colágeno...",
      "Finalizando fórmula personalizada..."
    ];

    let msgIndex = 0;
    setLoadingMessage(messages[0]);

    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) {
        setLoadingMessage(messages[msgIndex]);
      } else {
        clearInterval(interval);
        setStep('success');
      }
    }, 1500); // Change message every 1.5 seconds
  };

  const handleFinalClick = () => {
    // Here you would typically redirect to the actual payment gateway
    // passing the parameters via URL or keeping them in a global store.
    // For this demo, we'll just alert.
    alert(`Redirecionando para o checkout com a fórmula de ${petName}...`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative min-h-[500px] flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors z-10"
        >
          ✕
        </button>

        <div className="p-8 flex-grow flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: FORM */}
            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                    PREENCHA OS DADOS DO SEU PET PARA UMA FÓRMULA PERSONALIZADA
                  </h2>
                  <p className="text-slate-500 text-sm">
                    Precisamos dessas informações para calcular a dosagem exata de colágeno.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setPetType('dog')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      petType === 'dog' 
                        ? 'border-green-500 bg-green-50 text-green-700' 
                        : 'border-slate-200 text-slate-500 hover:border-green-300'
                    }`}
                  >
                    <Dog className="w-8 h-8 mb-2" />
                    <span className="font-bold">CACHORRO</span>
                  </button>
                  <button
                    onClick={() => setPetType('cat')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                      petType === 'cat' 
                        ? 'border-green-500 bg-green-50 text-green-700' 
                        : 'border-slate-200 text-slate-500 hover:border-green-300'
                    }`}
                  >
                    <Cat className="w-8 h-8 mb-2" />
                    <span className="font-bold">GATO</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Nome do PET</label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Ex: Rex"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Raça do PET</label>
                    <input
                      type="text"
                      value={petBreed}
                      onChange={(e) => setPetBreed(e.target.value)}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Ex: Labrador"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Qual o peso do PET (kg)</label>
                    <input
                      type="number"
                      value={petWeight}
                      onChange={(e) => setPetWeight(e.target.value)}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                      placeholder="Ex: 25"
                    />
                  </div>
                </div>

                <button
                  onClick={handleCalculate}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition active:scale-95 uppercase tracking-wide flex items-center justify-center"
                >
                  Calcular a FÓRMULA <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </motion.div>
            )}

            {/* STEP 2: LOADING */}
            {step === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-6 text-center py-12"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <Loader2 className="w-16 h-16 text-green-600 animate-spin relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 animate-pulse">
                  {loadingMessage}
                </h3>
                <div className="w-full bg-slate-100 rounded-full h-2 max-w-xs mx-auto overflow-hidden">
                  <motion.div 
                    className="h-full bg-green-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 7.5, ease: "linear" }}
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900">
                  A fórmula do <span className="text-green-600">{petName}</span> está pronta!
                </h2>

                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left space-y-3">
                  <p className="text-slate-700">
                    Com base no peso de <strong>{petWeight}kg</strong> e na raça <strong>{petBreed}</strong>, personalizamos o guia de dosagem exata.
                  </p>
                  <p className="text-slate-700">
                    Isso garantirá que o <strong>{petName}</strong> absorva 100% dos peptídeos de colágeno, acelerando a recuperação da pele e o fim da coceira.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleFinalClick}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transform transition hover:scale-105 animate-pulse uppercase text-lg"
                  >
                    QUERO A FÓRMULA AGORA
                  </button>
                  <p className="text-xs text-slate-400 mt-4">
                    Garantia de satisfação de 7 dias incluída.
                  </p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default CheckoutFlow;
