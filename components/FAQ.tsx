import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Isso funciona para qualquer raça de cachorro?",
    answer: "Sim! A perda de colágeno é um processo biológico natural que ocorre em todos os cães após os 2 anos de idade, independentemente da raça ou porte. O método funciona reconstruindo essa barreira universal."
  },
  {
    question: "Meu cachorro já é idoso, ainda vai funcionar?",
    answer: "Com certeza. Cães idosos têm a maior deficiência de colágeno. Embora o reparo possa levar um pouco mais de tempo do que em um cão jovem, os benefícios de conforto e alívio da coceira são frequentemente ainda mais visíveis em cães sêniores."
  },
  {
    question: "Posso dar junto com o Apoquel ou outros remédios?",
    answer: "Sim. O Método PET Colágeno é natural e não interfere nos medicamentos. Na verdade, muitos tutores conseguem reduzir gradualmente os medicamentos (com orientação veterinária) à medida que a barreira da pele se fortalece."
  },
  {
    question: "Como eu recebo o acesso?",
    answer: "O acesso é imediato e digital. Assim que o pagamento for confirmado, você receberá um e-mail com o link para acessar o Método e todos os bônus gratuitos."
  },
  {
    question: "E se meu cachorro não gostar do sabor?",
    answer: "A fórmula líquida é projetada para ser altamente palatável. No entanto, se você tiver qualquer dificuldade, nossa garantia de 7 dias cobre você totalmente. Devolvemos seu dinheiro sem problemas."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex justify-between items-center p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
          >
            <span className="font-semibold text-slate-800">{faq.question}</span>
            {openIndex === index ? (
              <ChevronUp className="w-5 h-5 text-slate-500" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500" />
            )}
          </button>
          {openIndex === index && (
            <div className="p-4 bg-white text-slate-600 border-t border-slate-200">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;