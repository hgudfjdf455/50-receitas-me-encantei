
import React, { useState } from 'react';
import { 
  CheckCircle, 
  ChefHat, 
  Clock, 
  ShieldCheck, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  TrendingUp, 
  DollarSign, 
  Heart,
  ArrowRight,
  Check,
  Award,
  Shield,
  Lock,
  Gift
} from 'lucide-react';

// --- Sub-components ---

const CustomSeal = () => (
  <div className="relative w-72 h-72 flex items-center justify-center select-none transform hover:scale-105 transition-transform duration-500">
    {/* Scalloped Edge Effect (The "Stamp" look) */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-56 h-56 bg-pink-100 rounded-full animate-pulse opacity-20"></div>
    </div>
    
    {/* Decorative Ribbons */}
    <div className="absolute -bottom-4 flex justify-center w-full gap-1">
      <div className="w-12 h-20 bg-gradient-to-b from-pink-600 to-pink-800 shadow-lg clip-path-ribbon-left"></div>
      <div className="w-12 h-20 bg-gradient-to-b from-pink-600 to-pink-800 shadow-lg clip-path-ribbon-right"></div>
    </div>

    {/* Main Circular Seal Body */}
    <div className="relative w-52 h-52 bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center justify-center p-1 border-2 border-stone-100">
      {/* Golden Outer Border */}
      <div className="absolute inset-0 rounded-full border-[6px] border-double border-yellow-500/30"></div>
      
      {/* Inner Content Area */}
      <div className="w-full h-full rounded-full bg-gradient-to-tr from-white to-pink-50 flex flex-col items-center justify-center border-4 border-pink-500 relative overflow-hidden">
        
        {/* Subtle Shine Overlay */}
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-white/40 to-transparent rotate-45 pointer-events-none"></div>

        <div className="z-10 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-pink-600 uppercase tracking-widest mb-1">Garantia de</span>
          <div className="flex items-baseline gap-1">
            <span className="text-6xl font-black text-stone-900 leading-none drop-shadow-sm">7</span>
            <span className="text-lg font-bold text-stone-900 uppercase">Dias</span>
          </div>
          
          <div className="mt-4 flex items-center gap-0.5 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill="currentColor" />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Security Icon Floating */}
    <div className="absolute -right-2 top-10 bg-white p-2 rounded-full shadow-lg border border-stone-100 text-green-600 transform rotate-12">
      <ShieldCheck size={24} />
    </div>
    
    <style dangerouslySetInnerHTML={{ __html: `
      .clip-path-ribbon-left {
        clip-path: polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%);
        transform: rotate(-15deg) translateX(10px);
      }
      .clip-path-ribbon-right {
        clip-path: polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%);
        transform: rotate(15deg) translateX(-10px);
      }
    `}} />
  </div>
);

// --- Main Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-pink-100 font-sans">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Heart className="text-pink-500 fill-pink-500" size={24} />
        <span className="font-bold text-stone-800 text-lg tracking-tight">Me Encantei</span>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-pink-50 to-stone-50 overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col items-center">
      <div className="w-full text-center">
        <div className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full text-xs font-bold mb-6 tracking-wider uppercase">
          🔥 GUIA DEFINITIVO PARA CONFEITEIRAS
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-5xl mx-auto">
          🍰 Recheios Me Encantei: 50 Receitas Profissionais para Criar <span className="text-pink-600">Doces Irresistíveis</span> e Vender Muito Mais
        </h1>
        
        <div className="mb-8 flex justify-center relative">
          <div className="relative group">
            <img 
              src="https://i.imgur.com/PpBOD1A.png" 
              alt="Destaque de Recheios" 
              className="rounded-2xl shadow-2xl max-w-full md:max-w-md border-4 border-white transform hover:rotate-1 transition-transform"
            />
          </div>
        </div>

        <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-3xl mx-auto font-normal leading-relaxed">
          Aprenda passo a passo como preparar recheios cremosos, estáveis e lucrativos — mesmo que você esteja começando agora na confeitaria.
        </p>
        <div className="flex flex-col items-center gap-6">
          <a href="#pricing" className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-xl text-xl font-bold transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2 animate-pulse-green w-full max-w-md">
            SIM! QUERO AS 50 RECEITAS POR R$9,90 <ArrowRight size={20} />
          </a>
          <div className="flex items-center gap-3 px-4 py-2 border border-stone-200 rounded-xl bg-white">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i + 10}/32/32`} alt="Aluna" className="w-8 h-8 rounded-full border-2 border-white" />
              ))}
            </div>
            <span className="text-sm font-semibold text-stone-500">+2.500 Alunas satisfeitas</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TargetAudience = () => (
  <section className="py-20 px-4 bg-white">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-5xl font-bold mb-12 text-stone-900 leading-tight">
        O <span className="text-pink-600">Recheios Me Encantei</span> é perfeito para você que:
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-left">
        {[
          "Quer fazer doces que arrancam elogios e pedidos de repetição. 🍰",
          "Deseja recheios com textura perfeita, sabor marcante e padrão profissional.",
          "Quer aumentar o valor dos seus bolos, tortas e sobremesas com qualidade premium. 💎",
          "Busca receitas que não escorrem, não cristalizam e não ficam enjoativas.",
          "Quer produzir com segurança, mesmo sendo iniciante, seguindo um método testado."
        ].map((item, idx) => (
          <div key={idx} className="flex items-start gap-4 p-5 rounded-3xl bg-stone-50 border border-stone-100 hover:border-pink-200 transition-all duration-300">
            <div className="mt-1 shrink-0">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <p className="text-lg text-stone-700 font-medium leading-tight">{item}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhatInside = () => {
  const content = [
    { title: "Recheios Clássicos", items: ["Brigadeiro Gourmet", "Doce de Leite with Nozes", "Ninho com Morango", "Coco Cremoso"] },
    { title: "Frutados e Refrescantes", items: ["Geleia de Frutas Vermelhas", "Mousse de Limão Siciliano", "Compota de Abacaxi", "Maracujá Aveludado"] },
    { title: "Gourmet e Premium", items: ["Pistache Real", "Ganache de Chocolate Belga", "Caramelo Salgado", "Creme de Avelã Caseiro"] },
    { title: "Especiais para Venda", items: ["Recheios para Ovos de Colher", "Cremes para Copos da Felicidade", "Estruturados para Bolos de Festa"] }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">O que você vai encontrar no E-book</h2>
          <p className="text-stone-600 font-normal">São 50 receitas detalhadas passo a passo para você nunca mais errar.</p>
        </div>

        {/* Galeria de Imagens Reduzida (max-w-4xl em vez de 7xl) */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="overflow-hidden rounded-2xl shadow-md border-2 border-white transform hover:scale-[1.05] transition-transform">
            <img src="https://i.imgur.com/kZAVktH.png" alt="Demonstração Recheio 1" className="w-full h-auto object-cover" />
          </div>
          <div className="overflow-hidden rounded-2xl shadow-md border-2 border-white transform hover:scale-[1.05] transition-transform">
            <img src="https://i.imgur.com/B5EIQ9J.png" alt="Demonstração Recheio 2" className="w-full h-auto object-cover" />
          </div>
          <div className="overflow-hidden rounded-2xl shadow-md border-2 border-white transform hover:scale-[1.05] transition-transform">
            <img src="https://i.imgur.com/gSGUm2Z.png" alt="Demonstração Recheio 3" className="w-full h-auto object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.map((group, idx) => (
            <div key={idx} className="bg-pink-50/50 p-8 rounded-3xl border border-pink-100">
              <div className="flex items-center gap-3 mb-6">
                <ChefHat className="text-pink-600" />
                <h3 className="text-2xl font-bold text-pink-900">{group.title}</h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-stone-700 font-normal">
                    <span className="w-1.5 h-1.5 bg-pink-400 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => (
  <section id="pricing" className="pt-8 pb-24 px-4 bg-stone-50">
    <div className="max-w-6xl mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-3 text-stone-900">Garanta seu acesso agora!</h2>
        <p className="text-stone-500 font-normal mb-0">Aproveite o preço promocional de lançamento por tempo limitado.</p>
    </div>
    
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      
      {/* Opção 1: R$ 9,90 */}
      <div className="bg-white rounded-[40px] shadow-xl overflow-hidden border-4 border-pink-100 relative h-full flex flex-col">
        <div className="absolute top-8 right-[-40px] bg-yellow-400 text-yellow-900 font-bold px-12 py-1 rotate-45 shadow-sm text-xs tracking-wider">
          OFERTA FLASH
        </div>
        <div className="p-8 md:p-12 text-center flex-grow flex flex-col">
          <div className="mb-6 flex justify-center">
            <img 
              src="https://i.imgur.com/sREt72o.png" 
              alt="Visual do Produto" 
              className="w-56 h-auto drop-shadow-xl transform hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="mb-6">
            <p className="text-stone-400 line-through text-lg font-normal">De R$ 197,00</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-stone-900 self-start mt-2">R$</span>
              <span className="text-7xl font-bold text-pink-600 tracking-tighter">9</span>
              <span className="text-2xl font-bold text-stone-900 self-end mb-3">,90</span>
            </div>
            <p className="text-green-600 font-bold text-sm mt-2 flex items-center justify-center gap-1">
              <CheckCircle size={16} /> Você economiza R$ 187,10
            </p>
          </div>

          <ul className="text-left space-y-4 mb-10 max-w-md mx-auto flex-grow">
            {[
              "E-book 50 Receitas Profissionais (PDF)",
              "Acesso Vitalício e Atualizações"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-stone-700">
                <CheckCircle className="text-green-500 shrink-0" size={20} />
                <span className="font-semibold text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white text-xl font-bold py-6 rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 mb-4 uppercase tracking-wide">
            Quero comprar agora
          </button>
        </div>
      </div>

      {/* Opção 2: R$ 12,90 */}
      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-pink-600 relative h-full flex flex-col md:scale-105 z-10">
        <div className="absolute top-8 right-[-40px] bg-pink-600 text-white font-bold px-12 py-1 rotate-45 shadow-sm text-xs tracking-wider">
          OFERTA PREMIUM
        </div>
        <div className="p-8 md:p-12 text-center flex-grow flex flex-col">
          <div className="mb-6 flex items-center justify-center -space-x-6">
            <div className="relative z-10">
              <img 
                src="https://i.imgur.com/sREt72o.png" 
                alt="Visual do Produto Premium" 
                className="w-48 h-auto drop-shadow-xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="z-20 flex items-center gap-1 -ml-2">
              <span className="text-3xl font-black text-pink-600 animate-pulse drop-shadow-lg">+</span>
              <div className="bg-gradient-to-br from-pink-500 to-pink-700 p-3 rounded-2xl shadow-2xl border-2 border-white transform rotate-12 animate-bounce-slow flex flex-col items-center justify-center min-w-[70px]">
                <Gift size={32} className="text-white" />
                <span className="text-[9px] font-black text-white mt-1 uppercase tracking-tighter">SURPRESA</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-stone-400 line-through text-lg font-normal">De R$ 197,00</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-stone-900 self-start mt-2">R$</span>
              <span className="text-7xl font-bold text-pink-600 tracking-tighter">12</span>
              <span className="text-2xl font-bold text-stone-900 self-end mb-3">,90</span>
            </div>
            <p className="text-green-600 font-bold text-sm mt-2 flex items-center justify-center gap-1">
              <CheckCircle size={16} /> Você economiza R$ 184,10
            </p>
          </div>

          <ul className="text-left space-y-4 mb-10 max-w-md mx-auto flex-grow">
            {[
              "E-book 50 Receitas Profissionais (PDF)",
              "Acesso Vitalício e Atualizações",
              "Suporte Prioritário por E-mail",
              "Certificado de Aluna Me Encantei"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-stone-700">
                <CheckCircle className="text-green-500 shrink-0" size={20} />
                <span className="font-semibold text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white text-xl font-bold py-6 rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 mb-4 uppercase tracking-wide animate-pulse-green">
            Quero comprar agora
          </button>
        </div>
      </div>

    </div>

    <div className="max-w-xl mx-auto mt-12 flex items-center justify-center gap-6 opacity-60">
        <img src="https://logodownload.org/wp-content/uploads/2014/10/visa-logo-1.png" alt="Visa" className="h-4" />
        <img src="https://logodownload.org/wp-content/uploads/2014/07/mastercard-logo-7.png" alt="Mastercard" className="h-6" />
        <img src="https://logodownload.org/wp-content/uploads/2019/08/pix-logo-3.png" alt="Pix" className="h-5" />
    </div>
  </section>
);

const Guarantee = () => (
  <section className="py-24 px-4 bg-white overflow-hidden">
    <div className="max-w-5xl mx-auto relative">
      <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-8 md:p-16 rounded-[48px] shadow-2xl shadow-stone-200/50 border border-stone-100 relative">
        <div className="relative shrink-0 flex items-center justify-center w-72 h-72 bg-white rounded-full">
           <CustomSeal />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-bold mb-6 border border-green-100">
             <Check size={14} /> COMPRA 100% SEGURA
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-stone-900">Sua Satisfação ou Seu Dinheiro de Volta</h2>
          <p className="text-stone-600 leading-relaxed text-lg font-normal">
            O meu compromisso é com o seu resultado na confeitaria. Eu tenho tanta confiança na qualidade desse método que ofereço uma <strong>garantia de 7 dias</strong>.
          </p>
          <div className="mt-6 p-4 bg-stone-50 rounded-2xl border border-stone-100 italic text-stone-500 text-sm">
            "Se você não ficar encantada com as receitas, basta enviar um único e-mail e devolvemos cada centavo. Sem perguntas, sem burocracia."
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 py-6 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left group"
      >
        <span className="text-lg font-bold text-stone-800 group-hover:text-pink-600 transition-colors">{question}</span>
        {isOpen ? <ChevronUp className="text-pink-600" /> : <ChevronDown className="text-stone-400" />}
      </button>
      {isOpen && (
        <div className="mt-4 text-stone-600 leading-relaxed text-base font-normal animate-fadeIn">
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { question: "Como vou receber o conteúdo?", answer: "O acesso é imediato! Assim que seu pagamento for confirmado, você receberá um e-mail com o link para baixar o E-book em PDF e os detalhes de acesso." },
    { question: "Preciso de batedeira profissional?", answer: "Não! A maioria das receitas pode ser feita à mão ou com utensílios básicos que você já tem em casa." },
    { question: "O acesso tem prazo de validade?", answer: "Não, o acesso é vitalício. Uma vez baixado, o arquivo é seu para sempre e você pode consultar quando quiser, inclusive imprimir se preferir." },
    { question: "As receitas servem para bolos de festa?", answer: "Sim! Muitas receitas foram desenvolvidas especificamente para ter a estabilidade necessária para bolos de festa e bolos de andar." },
    { question: "Como tiro dúvidas das receitas?", answer: "Oferecemos suporte via e-mail para todos os alunos caso você tenha alguma dificuldade técnica com as receitas." }
  ];

  return (
    <section className="py-20 px-4 bg-stone-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Dúvidas Frequentes</h2>
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          {faqs.map((f, i) => <FAQItem key={i} question={f.question} answer={f.answer} />)}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-stone-900 text-white text-center">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Heart className="text-pink-500 fill-pink-500" size={24} />
      </div>
      <p className="text-stone-500 mb-8 max-w-md mx-auto text-sm font-normal">
        Transformando a vida de confeiteiras através de conhecimento prático e lucrativo.
      </p>
      <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-600 font-normal">
        <p>© 2024 Recheios Me Encantei. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-pink-400">Termos de Uso</a>
          <a href="#" className="hover:text-pink-400">Privacidade</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TargetAudience />
      <WhatInside />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
      
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-pink-100 z-50">
        <a 
          href="#pricing" 
          className="bg-green-600 text-white text-center block py-4 rounded-xl font-bold shadow-lg uppercase tracking-wide text-sm animate-pulse-green"
        >
          QUERO AS 50 RECEITAS AGORA
        </a>
      </div>
    </div>
  );
}
