import React from 'react';
import { Check, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import TestimonialCarousel from './TestimonialCarousel';
import FAQ from './FAQ';

interface SalesPageProps {
  onCtaClick: () => void;
}

const SalesPage: React.FC<SalesPageProps> = ({ onCtaClick }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 space-y-12">
      
      {/* Header Section */}
      <header className="text-center space-y-4">
        <p className="text-sm font-bold tracking-widest text-slate-500 uppercase">BEM-ESTAR PARA PATAS</p>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight text-slate-900">
          A perda oculta de colágeno que está causando as alergias do seu cão (e por que os medicamentos sempre falham)
        </h1>
        <p className="text-xl italic text-slate-700 font-medium">
          “Se o seu cão tem coceira crônica, hot spots, infecções de ouvido ou patas em carne viva — todos eles compartilham a mesma causa raiz.”
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm text-slate-500 pt-4">
          <span className="font-semibold text-slate-700">– Dra. Jéssica Andrade, Dermatologista Veterinária</span>
          <span>|</span>
          <span>Publicado em: 15 de setembro de 2025</span>
        </div>
      </header>

      {/* Image 1 */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/Untitled_design_-_2025-09-11T132636.157.webp?v=1760350052&width=1280" 
          alt="Veterinarian examining a dog" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* Introduction */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <p>Se o seu cão tem problemas crônicos de alergia, você provavelmente já tentou o que a maioria dos tutores tenta.</p>
        <p className="font-semibold">Se você já comprou Apoquel ou Cytopoint...</p>
        <p className="font-semibold">Se você mudou para ração prescrita...</p>
        <p className="font-semibold">Se você tentou shampoos medicados e anti-histamínicos...</p>
        <p>E se o seu cão ainda está se coçando, lambendo as patas até ficarem em carne viva, desenvolvendo hot spots ou lidando com infecções de ouvido recorrentes... você não está sozinho.</p>
        <p>Passei mais de 15 anos como dermatologista veterinária, trabalhando com milhares de cães com condições crônicas de pele.</p>
        <p>E o que descobri me chocou: quase 80% dos medicamentos para alergia no mercado apenas mascaram os sintomas.</p>
        <p>Eles não tratam a causa oculta.</p>
        <p>Eles não reconstroem nada.</p>
        <p>E é por isso que o seu cão continua sofrendo.</p>
      </section>

      {/* Image 2 (GIF) */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/1759228130-ASSEENON-ezgif.com-optimize.gif?v=1760368839&width=1280" 
          alt="Dog scratching illustration" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* The Wrong Battle */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">A maioria dos tutores está lutando a batalha errada</h2>
        <p>No começo, parece simples.</p>
        <p>Seu cão começa a se coçar.</p>
        <p>Tem uma infecção de ouvido.</p>
        <p>Desenvolve hot spots.</p>
        <p>Então você compra o medicamento que o veterinário recomenda.</p>
        <p>Mas veja o que você realmente está recebendo:</p>
        
        <ul className="space-y-4 bg-slate-50 p-6 rounded-lg border-l-4 border-red-400">
          <li className="flex items-start"><AlertCircle className="w-6 h-6 text-red-500 mr-2 flex-shrink-0 mt-1" /> <span><strong>Apoquel + Cytopoint</strong> → suprimem a resposta imunológica, oferecem alívio de curto prazo, não reconstroem.</span></li>
          <li className="flex items-start"><AlertCircle className="w-6 h-6 text-red-500 mr-2 flex-shrink-0 mt-1" /> <span><strong>Anti-histamínicos</strong> → bloqueiam os receptores de histamina sem tratar o motivo pelo qual os alérgenos estão penetrando tão profundamente.</span></li>
          <li className="flex items-start"><AlertCircle className="w-6 h-6 text-red-500 mr-2 flex-shrink-0 mt-1" /> <span><strong>Ração prescrita</strong> → remove possíveis gatilhos, mas não corrige a barreira quebrada que permite a entrada dos alérgenos.</span></li>
        </ul>

        <p>É por isso que você percebe uma pequena melhora… e depois nada.</p>
        <p>Porque o problema real não são os alérgenos.</p>
        <p>E essa percepção me atingiu durante um dos casos mais difíceis da minha carreira.</p>
      </section>

      {/* Image 3 */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/Untitled_design_1.avif?v=1760353517" 
          alt="Sad dog" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* Daisy's Story */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">Quando a sabedoria convencional falhou no meu consultório</h2>
        <p>Daisy era uma Golden Retriever de 7 anos.</p>
        <p>Sua tutora, Sarah, fez tudo “certo”:</p>
        <div className="flex flex-wrap gap-2 my-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">✅ Ração hipoalergênica premium.</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">✅ Banhos medicados semanais.</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">✅ Apoquel diariamente + Cytopoint a cada 2 semanas.</span>
        </div>
        <p>Mesmo assim, Daisy se coçava até ficar em carne viva todas as noites e tinha infecções de ouvido recorrentes.</p>
        <p>Prescrevi medicamentos mais fortes.</p>
        <p>Nada mudou.</p>
        <p>Tentamos imunoterapia.</p>
        <p>A condição piorou.</p>
        <p>Sarah sentou em lágrimas e fez a pergunta que me destruiu: “Por que ela ainda está sofrendo… se eu fiz tudo certo?”</p>
        <p>Eu não tinha resposta.</p>
        <p>Naquela noite, fiz disso minha missão: encontrar a verdadeira resposta — não importava o que isso revelasse sobre a minha profissão.</p>
        <p>Naquela noite, revisei todos os artigos científicos que consegui encontrar.</p>
        <p className="font-bold text-xl">E foi aí que tudo mudou.</p>
      </section>

      {/* Image 4 */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/golden-retriever-skin-issues-v0-gn5mew8hgmyb1_1.jpg?v=1760740567&width=1280" 
          alt="Golden retriever skin issues" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* The Hidden Cause */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">A causa oculta chocante: perda de colágeno</h2>
        <p>Estávamos pensando nisso de forma inversa.</p>
        <div className="flex flex-col space-y-2">
            <span className="text-red-600 font-bold">❌ Não é “apenas alergias severas”.</span>
            <span className="text-red-600 font-bold">❌ Não é “histamina em excesso”.</span>
            <span className="text-red-600 font-bold">❌ Não é “falta de exercício”.</span>
        </div>
        <p className="bg-yellow-50 p-4 border-l-4 border-yellow-400">
          <strong>A verdadeira causa oculta é esta:</strong> a barreira da pele dos cães se rompe à medida que eles perdem colágeno após os 2 anos de idade.
        </p>
        <p>A barreira da pele — a parede protetora que mantém os alérgenos na superfície — é feita de colágeno (Tipos I e III).</p>
        <p>Os cães perdem de 7 a 10% do colágeno por ano após pararem de crescer. À medida que o colágeno se esgota, a barreira enfraquece.</p>
        <p>Fendas se formam.</p>
        <p>Alérgenos que antes ficavam na superfície agora penetram profundamente — pólen, poeira, bactérias — desencadeando respostas imunológicas massivas.</p>
        <p>Essa é a coceira crônica.</p>
        <p>Os hot spots.</p>
        <p>As infecções de ouvido que continuam voltando.</p>
        <p>A inflamação que não para.</p>
        <p>Os medicamentos suprimem a reação do sistema imunológico.</p>
        <p>Mas não reparam as lacunas estruturais da barreira.</p>
        <p>É por isso que eles funcionam temporariamente — e depois falham.</p>
        <p>A ruptura continua piorando.</p>
        <p>Se você sentiu que estava enlouquecendo ao gastar milhares sem resultados — você não está louco.</p>
        <p>Os tratamentos nunca foram projetados para corrigir isso.</p>
        
        <div className="bg-slate-100 p-6 rounded-lg">
            <p className="font-bold mb-2">E aqui está o que me deixou com raiva:</p>
            <p>Dermatologistas veterinários sabem há anos sobre o papel do colágeno. Mas veterinários de clínica geral nunca foram ensinados sobre isso. Essa lacuna de conhecimento manteve seu cão sofrendo.</p>
        </div>
      </section>

      {/* Image 5 */}
      <div className="w-full">
        <img 
          src="https://i.imgur.com/DMcWU2W.jpeg" 
          alt="Scientific diagram" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* Why Common Solutions Fail */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">Por que as soluções comuns falham (e sempre falharão)</h2>
        <p>Testei todos os principais suplementos contra essa realidade.</p>
        <ul className="space-y-4">
            <li className="flex gap-3">
                <span className="text-red-500 font-bold">❌</span>
                <span><strong>Óleo de peixe ômega-3?</strong> Ajuda na inflamação. Mas não reconstrói o colágeno perdido. Falha.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-500 font-bold">❌</span>
                <span><strong>Probióticos?</strong> Apoiam a saúde intestinal. Não restauram a barreira da pele. Falha.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-500 font-bold">❌</span>
                <span><strong>Glucosamina?</strong> Baixa absorção (menos de 30% em cães). Não trata a perda de colágeno. Falha.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-500 font-bold">❌</span>
                <span><strong>Medicamentos prescritos?</strong> Mascaram os sintomas temporariamente, sem reconstrução a longo prazo. Falha.</span>
            </li>
        </ul>
        <p>Todos eles ignoram o verdadeiro mecanismo: depleção de colágeno.</p>
        <p>Por que o público não sabia disso? Porque suplementos estruturais não são prescritos em clínicas veterinárias. Não há receita recorrente. O sistema manteve isso oculto.</p>
      </section>

      {/* Image 6 */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/Untitled_design_-_2025-09-11T163432.459.webp?v=1760350982&width=1280" 
          alt="Collagen structure" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* The Solution */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">O segredo profissional: colágeno multi-tipo em forma líquida</h2>
        <p>A barreira da pele do seu cão precisa que os três tipos de colágeno trabalhem juntos:</p>
        <ul className="grid gap-4 md:grid-cols-1">
            <li className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <strong>Colágeno Tipo I</strong> → Reconstrói a barreira da pele (90% do tecido cutâneo).
            </li>
            <li className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <strong>Colágeno Tipo II</strong> → Reduz a inflamação sistêmica que impulsiona a coceira.
            </li>
            <li className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <strong>Colágeno Tipo III</strong> → Repara tecidos danificados e cicatriza hot spots rapidamente.
            </li>
        </ul>
        <p>Faltar até mesmo um tipo significa reparo incompleto.</p>
        <p>A barreira não consegue se reconstruir totalmente.</p>
        <p>Além disso, Glucosamina para apoiar a integração dos tecidos e Ácido Hialurônico para reter a umidade.</p>
        <p><strong>Por que o líquido importa:</strong> cápsulas e pós têm moléculas grandes de colágeno que os cães não conseguem absorver de forma eficaz (apenas 20–30% é utilizado).</p>
        <p>O colágeno líquido já vem quebrado em pequenos peptídeos — até 98% de absorção.</p>
        <p>O corpo do seu cão pode realmente usá-lo para reconstruir.</p>
        <p>Por fornecer todos os três tipos de colágeno na forma mais biodisponível, ele pode reconstruir toda a barreira de dentro para fora.</p>
        <p>Isso não é novo — apenas foi escondido da medicina veterinária tradicional até agora.</p>
        
        <div className="text-center py-6">
            <h3 className="text-2xl font-bold text-blue-900 uppercase">É POR ISSO QUE ESTAMOS DISPONIBILIZANDO ESSA FÓRMULA:</h3>
            <h2 className="text-4xl font-extrabold text-blue-600 mt-2">Método PET Colágeno</h2>
        </div>
      </section>

      {/* Image 7 */}
      <div className="w-full">
        <img 
          src="https://i.imgur.com/tRG7PZg.jpeg" 
          alt="Before and After" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* Proof */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">Prova de que funciona</h2>
        <p>Quando testei essa fórmula na prática, os resultados me surpreenderam.</p>
        <p>Em um grupo de 147 cães com problemas de pele e alergias resistentes ao tratamento, 141 mostraram melhora perceptível em 6–8 semanas.</p>
        <p>Os tutores relataram:</p>
        <ul className="space-y-2 pl-4">
            <li className="flex items-center"><Check className="text-green-500 mr-2" /> Menos coceira e lambedura das patas</li>
            <li className="flex items-center"><Check className="text-green-500 mr-2" /> Cicatrização dos hot spots (alguns pela primeira vez em meses)</li>
            <li className="flex items-center"><Check className="text-green-500 mr-2" /> Infecções crônicas de ouvido desaparecendo</li>
            <li className="flex items-center"><Check className="text-green-500 mr-2" /> Pele inflamada e em carne viva voltando ao normal</li>
            <li className="flex items-center"><Check className="text-green-500 mr-2" /> Crescimento de pelos em áreas sem pelo</li>
        </ul>

        <p>Veterinários observaram melhora nos “níveis de conforto” nas consultas.</p>
        <p>Sarah tentou com a Daisy.</p>
        <p>Na semana 2, Daisy dormiu a noite inteira sem se coçar.</p>
        <p>Primeira vez em anos.</p>
        <p>Na semana 4, as patas já não estavam mais em carne viva.</p>
        <p>Em 8 semanas, Sarah me disse: “É como se eu tivesse minha cachorra de volta.”</p>
        <p>E ela não foi a única.</p>
      </section>

      {/* Normalcy */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">Como o normal deveria ser</h2>
        <p>A maioria dos tutores aceita a coceira constante como “normal”.</p>
        <div className="flex gap-4 justify-center md:justify-start">
             <span className="bg-red-50 text-red-700 px-3 py-1 rounded border border-red-200">❌ Passeios mais curtos.</span>
             <span className="bg-red-50 text-red-700 px-3 py-1 rounded border border-red-200">❌ Visitas constantes.</span>
        </div>
        <p className="mt-2 text-center md:text-left"><span className="bg-red-50 text-red-700 px-3 py-1 rounded border border-red-200">❌ Noites sem dormir.</span></p>

        <p>Mas isso não é normal. Isso é sofrimento evitável.</p>
        <p>Com suporte adequado de colágeno, os cães podem:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm font-bold text-green-800">
             <div className="bg-green-50 p-3 rounded-lg border border-green-200">✅ Dormir tranquilamente a noite inteira.</div>
             <div className="bg-green-50 p-3 rounded-lg border border-green-200">✅ Ter pele saudável e cicatrizada.</div>
             <div className="bg-green-50 p-3 rounded-lg border border-green-200">✅ Parar a coceira e lambedura constantes.</div>
        </div>

        <p>O sofrimento desnecessário é assustador.</p>
        <p>Milhões de cães estão sofrendo agora por um problema que poderia ser revertido.</p>
      </section>

      {/* Image 8 */}
      <div className="w-full">
        <img 
          src="https://cdn.shopify.com/s/files/1/0921/1055/3431/files/Untitled_design_-_2025-09-11T144905.625_1.webp?v=1760355886&width=1280" 
          alt="Happy dog" 
          className="rounded-xl shadow-lg w-full"
        />
      </div>

      {/* Offer Section */}
      <section className="space-y-8 py-8 bg-slate-50 p-6 rounded-2xl shadow-inner">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Por que agir agora?</h2>
        <p className="text-lg text-slate-700">Círculos de dermatologia veterinária estão comentando sobre reparo da barreira. Mas aqui está o ponto:</p>
        <p className="text-lg text-slate-700 font-bold">O Método PET Colágeno está realizando uma PROMOÇÃO DE ANO NOVO e está sendo generosa.</p>
        
        <h3 className="text-2xl font-bold text-center text-blue-800 bg-blue-100 py-3 rounded">AO COMPRAR O MÉTODO PET COLÁGENO VOCÊ VAI GANHAR</h3>
        <p className="text-center">Você também leva todos os bônus abaixo, criados para acelerar e potencializar os resultados — sem custo adicional.</p>

        {/* Bonuses */}
        <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-4 py-2 bg-white shadow-sm rounded-r-lg">
                <h4 className="font-bold text-xl text-green-700">🎁 BÔNUS 1 — Guia de Dosagem Segura por Peso do Cão</h4>
                <p className="text-sm font-bold text-slate-500">Valor: R$ 97,00</p>
                <p className="text-slate-600 mt-2">Um guia prático que mostra exatamente quanto utilizar da receita, de acordo com o peso, idade e porte do seu cão, evitando excessos ou erros comuns.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4 py-2 bg-white shadow-sm rounded-r-lg">
                <h4 className="font-bold text-xl text-green-700">🎁 BÔNUS 2 — Protocolo de Recuperação da Barreira da Pele (8 a 12 semanas)</h4>
                <p className="text-sm font-bold text-slate-500">Valor: R$ 147,00</p>
                <p className="text-slate-600 mt-2">Um cronograma passo a passo mostrando o que esperar em cada fase da recuperação da pele, com sinais normais de melhora e ajustes recomendados ao longo do processo.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4 py-2 bg-white shadow-sm rounded-r-lg">
                <h4 className="font-bold text-xl text-green-700">🎁 BÔNUS 3 — Lista de Ingredientes Substituíveis e Alternativas Acessíveis</h4>
                <p className="text-sm font-bold text-slate-500">Valor: R$ 67,00</p>
                <p className="text-slate-600 mt-2">Nem sempre você encontra tudo facilmente. Este bônus mostra substituições seguras, alternativas mais acessíveis e como adaptar a receita sem comprometer o método.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4 py-2 bg-white shadow-sm rounded-r-lg">
                <h4 className="font-bold text-xl text-green-700">🎁 BÔNUS 4 — Guia Alimentar Anti-inflamatório para Cães com Coceira</h4>
                <p className="text-sm font-bold text-slate-500">Valor: R$ 127,00</p>
                <p className="text-slate-600 mt-2">Aprenda quais alimentos ajudam ou atrapalham a recuperação da pele e como ajustar a alimentação para reduzir inflamação enquanto o método age internamente.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4 py-2 bg-white shadow-sm rounded-r-lg">
                <h4 className="font-bold text-xl text-green-700">🎁 BÔNUS 5 — Checklist de Sinais de Evolução e Alerta</h4>
                <p className="text-sm font-bold text-slate-500">Valor: R$ 57,00</p>
                <p className="text-slate-600 mt-2">Um checklist simples para você saber: O que é melhora normal, O que é adaptação do organismo, Quando pausar ou ajustar. Ideal para dar segurança e tranquilidade durante o uso do método.</p>
            </div>
        </div>

        <div className="text-center font-bold text-2xl text-slate-800">
            👉 Valor total dos bônus: <span className="line-through text-red-500">R$ 495,00</span>
        </div>

        <div className="bg-green-50 p-6 rounded-xl border-2 border-green-400 text-center space-y-4">
            <h3 className="text-2xl font-bold text-green-800">✅ Mas aqui está a melhor parte</h3>
            <p className="text-lg">Ao adquirir o Método PET Colágeno, TODOS esses bônus são 100% gratuitos.</p>
            <p>Você não paga nada a mais por eles. Eles já estão incluídos como parte do método.</p>
            
            <div className="py-4">
                <p className="text-lg">Você leva:</p>
                <p className="font-bold text-xl">O Método PET Colágeno</p>
                <p className="text-green-600 font-bold">+ R$ 495,00 em bônus</p>
                <p>Pelo mesmo valor do método principal</p>
            </div>

            <div className="space-y-2">
                <p className="text-sm uppercase tracking-wide">ISSO TUDO POR APENAS</p>
                <p className="text-6xl font-extrabold text-green-600">R$ 37,00</p>
            </div>

            <button 
              onClick={onCtaClick}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform transition hover:scale-105 animate-pulse text-xl uppercase"
            >
                QUERO AGORA !
            </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-6 py-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Veja o que alguns tutores falaram do MÉTODO</h2>
        <TestimonialCarousel />
      </section>

      {/* Guarantee */}
      <section className="bg-white border-2 border-slate-200 p-8 rounded-2xl shadow-sm text-center space-y-4">
        <div className="flex justify-center mb-4">
            <ShieldCheck className="w-16 h-16 text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">GARANTIA DE 7 DIAS</h2>
        <p className="text-lg text-slate-700 leading-relaxed">
            Eu entendo o ceticismo. Você já tentou de tudo. Por isso, quero remover qualquer risco.
            Adquira o Método PET Colágeno hoje. Use-o. Veja os bônus. Comece a aplicar.
            Se, por qualquer motivo, dentro de 7 dias, você não sentir que esta é a solução definitiva
            para o problema de pele do seu cão, simplesmente envie um e-mail e nós devolveremos
            100% do seu dinheiro. Sem perguntas. Sem letras miúdas.
            Você não tem absolutamente nada a perder, exceto a coceira do seu cão.
        </p>
      </section>

      {/* Options */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-slate-900">Sua decisão</h2>
        <p>Você tem três opções:</p>
        <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <strong>Opção 1:</strong> Continuar usando tratamentos que não tratam a depleção da barreira. Continuar vendo seu cão sofrer. Aceitar que problemas crônicos de pele são “algo que você apenas gerencia”.
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <strong>Opção 2:</strong> Tentar prescrições mais fortes, com seus efeitos colaterais e dependência. Torcer para que continuem funcionando a longo prazo.
            </div>
            <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <strong>Opção 3:</strong> Tentar a abordagem veterinária que reconstrói a estrutura da barreira que causa o problema.
            </div>
        </div>
        <p className="font-semibold text-center mt-4">A escolha parece clara para mim. Mas é sua.</p>
        
        <div className="text-center">
            <button 
              onClick={onCtaClick}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-full shadow-lg transform transition hover:scale-105 text-xl uppercase mt-4"
            >
                QUERO O METODO AGORA
            </button>
        </div>
      </section>

      {/* Final Steps */}
      <section className="space-y-6 text-lg text-slate-700 leading-relaxed py-8">
        <h2 className="text-2xl font-bold text-slate-900">Junte-se a mais de 50.000 tutores que restauraram o conforto de seus cães</h2>
        <p>Se você está pronto para tratar a quebra da barreira, aqui está o que fazer:</p>
        <ol className="list-decimal pl-6 space-y-2 font-medium">
            <li>Comece o ritual diário simples — adicionar à comida todas as manhãs</li>
            <li>Observe a redução dos sintomas (dias 5–14)</li>
            <li>Note a cicatrização da pele (semanas 3–6)</li>
            <li>Aproveite a pele saudável e confortável (semanas 8–12)</li>
        </ol>
      </section>

      {/* FAQ */}
      <section className="space-y-6 py-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-6">Perguntas Frequentes</h2>
        <FAQ />
      </section>

    </div>
  );
};

export default SalesPage;