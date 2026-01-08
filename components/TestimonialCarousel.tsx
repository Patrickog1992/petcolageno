import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Mariana S.",
    dog: "Thor",
    text: "O Thor vivia com as patas vermelhas de tanto lamber. Gastamos uma fortuna com veterinários. Em 3 semanas usando o método, as patas estão clarinhas de novo!",
    image: "https://i.imgur.com/tZTNqej.jpeg"
  },
  {
    id: 2,
    name: "Carlos Eduardo",
    dog: "Luna",
    text: "Não acreditava que algo natural funcionaria onde remédios falharam. A Luna parou de se coçar à noite na primeira semana. O pelo voltou a crescer onde tinha falhas.",
    image: "https://i.imgur.com/WdSdfjd.jpeg"
  },
  {
    id: 3,
    name: "Fernanda L.",
    dog: "Bob",
    text: "O cheiro de 'cachorro doente' sumiu. A pele dele está rosada e saudável. O Método PET Colágeno salvou nossa sanidade e o conforto do Bob.",
    image: "https://i.imgur.com/Dk7XonM.jpeg"
  },
  {
    id: 4,
    name: "Roberto G.",
    dog: "Mel",
    text: "Simplesmente funciona. Segui o guia de dosagem do bônus e foi super fácil. Mel está muito mais feliz e brincando como filhote de novo.",
    image: "https://i.imgur.com/F2dFVPi.jpeg"
  }
];

const TestimonialCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[450px] md:h-96 overflow-hidden bg-slate-50 rounded-xl shadow-md border border-slate-100">
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center"
        >
          <div className="mb-4">
            <img 
              src={testimonials[currentIndex].image} 
              alt={testimonials[currentIndex].name} 
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md mx-auto"
            />
          </div>
          
          <div className="flex space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
          </div>
          
          <p className="text-lg text-slate-700 italic mb-6 line-clamp-4 max-w-lg">
            "{testimonials[currentIndex].text}"
          </p>
          
          <div>
            <h4 className="font-bold text-slate-900 text-lg">{testimonials[currentIndex].name}</h4>
            <p className="text-sm text-slate-500 font-medium">Tutor(a) de {testimonials[currentIndex].dog}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute bottom-4 w-full flex justify-center space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-green-500' : 'bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;