import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Calendar, Video, Users, PlayCircle, ShieldCheck, ChevronDown, ChevronUp, Clock, FileText, Zap } from 'lucide-react';
import { SectionWrapper, Button, Card } from './ui/LayoutComponents';
import { Theme } from '../types';
import { AUDIENCE_TARGETS, AUDIENCE_NOT_TARGETS, FAQ_ITEMS, LINKS } from '../constants';

// --- AUDIENCE (DOBRA 7) ---
export const AudienceSection = () => (
  <SectionWrapper theme={Theme.Black}>
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-black mb-8 text-white">
          ESTE WORKSHOP É PARA VOCÊ SE:
        </h2>
        <ul className="space-y-4">
          {AUDIENCE_TARGETS.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="text-green-500 shrink-0 mt-1" />
              <span className="text-lg text-gray-300">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-red-900/10 border border-red-500/20 p-8 rounded-2xl">
        <h3 className="text-2xl font-bold mb-6 text-red-500 flex items-center gap-2">
          <X className="w-8 h-8" /> NÃO É PARA VOCÊ SE:
        </h3>
        <ul className="space-y-4">
          {AUDIENCE_NOT_TARGETS.map((item, i) => (
            <li key={i} className="flex items-start gap-3 opacity-70">
              <X className="text-red-500 shrink-0 mt-1" />
              <span className="text-lg text-gray-300">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SectionWrapper>
);

// --- PRICING (DOBRA 9) ---
export const PricingSection = () => (
  <SectionWrapper theme={Theme.Red}>
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-display font-black mb-12 text-center">
        INVESTIMENTO ESTRATÉGICO
      </h2>
      
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Column: Price & CTA */}
        <div className="text-center lg:text-left">
          <div className="relative inline-block mb-6">
            <span className="text-2xl line-through text-white/50 absolute -top-6 left-0">De R$ 497</span>
            <div className="text-7xl md:text-9xl font-black tracking-tighter text-white">
              <span className="text-4xl align-top">R$</span>47
            </div>
          </div>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed font-light">
            Acesso a ferramentas, protocolos e metodologias que reduzem semanas de trabalho.
          </p>
          
          <div className="bg-black/20 p-4 rounded-lg inline-block mb-8 backdrop-blur-sm border border-white/10">
             <span className="font-bold">Por que tão barato?</span> <br/>Porque esse é o primeiro encontro — quero te impressionar.
          </div>

          <div className="hidden lg:block">
            <Button href={LINKS.checkout} variant="secondary" className="text-red-600 text-xl px-12 py-6 w-full md:w-auto">
              GARANTIR MINHA VAGA AGORA
            </Button>
          </div>
        </div>

        {/* Right Column: Included Items Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-black/30 backdrop-blur-md border border-white/20 p-8 rounded-3xl"
        >
          <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
             <Zap className="text-yellow-400 fill-yellow-400" />
             VOCÊ TERÁ ACESSO A:
          </h3>
          
          <ul className="space-y-6">
            <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Calendar className="text-white" size={20} />
              </div>
              <span>09 e 10/12 — das 19h às 22h</span>
            </li>
            <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Video className="text-white" size={20} />
              </div>
              <span>Totalmente online</span>
            </li>
             <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Clock className="text-white" size={20} />
              </div>
              <span>2 dias intensivos</span>
            </li>
            <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Users className="text-white" size={20} />
              </div>
              <span>Time pode participar</span>
            </li>
            <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Check className="text-white" size={20} />
              </div>
              <span>Experiência prática</span>
            </li>
            <li className="flex items-center gap-4 text-lg font-medium">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <FileText className="text-white" size={20} />
              </div>
              <span>Materiais + modelos incluídos</span>
            </li>
          </ul>

          <div className="mt-8 lg:hidden">
            <Button href={LINKS.checkout} variant="secondary" fullWidth className="text-red-600 text-lg py-5">
              GARANTIR MINHA VAGA AGORA
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  </SectionWrapper>
);

// --- REPLAY (DOBRA 10) ---
export const ReplaySection = () => (
  <SectionWrapper theme={Theme.Black}>
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-neutral-900/50 p-8 rounded-2xl border border-white/10">
      <div className="bg-red-600 p-4 rounded-full shrink-0 animate-pulse">
        <PlayCircle className="w-10 h-10 text-white" />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">Não pode participar ao vivo?</h3>
        <p className="text-gray-400 text-lg">
          Você pode garantir o replay por 90 dias e assistir quando quiser. 
          O importante é não perder a chance de colocar sua empresa na Nova Era da IA.
        </p>
      </div>
    </div>
  </SectionWrapper>
);

// --- MENTOR (NEW SECTION) ---
export const MentorSection = () => (
  <SectionWrapper theme={Theme.Red}>
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative order-2 lg:order-1">
        {/* Mentor Visual with Image */}
        <div className="aspect-[3/4] rounded-2xl bg-black border-4 border-white/10 overflow-hidden relative group shadow-2xl">
           <img 
             src="https://raffanunes.com.br/wp-content/img_raffa/raffanunes_fundo.png" 
             alt="Raffa Nunes" 
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
           />
           
           {/* Gradient Overlay for text readability */}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
           
           <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
             <h3 className="text-4xl md:text-5xl font-display font-black text-white mb-2 leading-none">RAFFA NUNES</h3>
             <div className="h-1 w-20 bg-red-600 mb-4" />
             <p className="text-white/80 font-mono tracking-widest text-sm uppercase">Mentor de Negócios</p>
           </div>
        </div>
        
        {/* Floating Stats Card */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="absolute -bottom-6 -right-6 bg-white text-black p-6 rounded-xl shadow-xl hidden md:block max-w-xs z-20"
        >
           <div className="text-3xl font-black mb-1">+40 Milhões</div>
           <div className="text-sm font-medium text-gray-600">Em faturamento gerado para clientes</div>
        </motion.div>
      </div>

      <div className="order-1 lg:order-2">
        <div className="inline-block px-4 py-1 bg-black/20 text-white border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            Conheça seu Mentor
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-black mb-8 leading-tight text-white">
            QUEM É SEU MENTOR?
        </h2>

        <div className="space-y-4">
          {[
            "Acelerei mais de 300 negócios nos últimos 2 anos",
            "Realizei mais de 2 mil horas de atendimentos individuais de MENTORIA",
            "Implementei EMPILHAMENTO DE FUNIS DE VENDAS que venderam 7 dígitos",
            "Movimentei mais de 40 milhões em faturamento, consolidando todos os negócios que implementei e acompanhei",
            "Implementei estratégias de operações de 7 e 8 dígitos",
            "Me tornei um especialista em funis de vendas, ecossistemas de produtos, IA aplicada e marketing de alta performance"
          ].map((text, i) => (
             <div key={i} className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">
                   <Check size={14} className="text-white" />
                </div>
                <p className="text-white/90 leading-relaxed text-lg">{text}</p>
             </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 bg-black/20 border-l-4 border-white rounded-r-xl">
           <p className="text-lg italic font-medium text-white/90">
             "Atualmente acelero negócios em todo o Brasil, através de ESTRATÉGIAS DE MARKETING, INTELIGÊNCIA ARTIFICIAL E FUNIS DE VENDAS"
           </p>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

// --- GUARANTEE (DOBRA 11) ---
export const GuaranteeSection = () => (
  <SectionWrapper theme={Theme.White}>
    <div className="max-w-3xl mx-auto text-center">
      <ShieldCheck className="w-20 h-20 text-red-600 mx-auto mb-6" />
      <h2 className="text-3xl md:text-5xl font-display font-black mb-6">
        GARANTIA DUPLA
      </h2>
      <p className="text-xl text-gray-600 mb-8">
        Se depois do primeiro dia você sentir que não teve clareza e resultado imediato: 
        <strong> devolvo 100% do dinheiro e você fica com o conteúdo do dia 1.</strong>
      </p>
      <div className="w-24 h-1 bg-red-600 mx-auto rounded-full" />
    </div>
  </SectionWrapper>
);

// --- FAQ (DOBRA 12) ---
export const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <SectionWrapper theme={Theme.Red}>
      <h2 className="text-3xl md:text-5xl font-display font-black text-center mb-12">
        PERGUNTAS FREQUENTES
      </h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="bg-black/20 rounded-xl overflow-hidden border border-white/10">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left font-bold text-lg hover:bg-white/5 transition-colors"
            >
              {item.question}
              {openIndex === i ? <ChevronUp /> : <ChevronDown />}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-white/80 leading-relaxed">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

// --- FINAL CTA (DOBRA 13) ---
export const FinalCTASection = () => (
  <SectionWrapper theme={Theme.Black} className="pb-32 pt-32">
    <div className="text-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-6xl font-display font-black mb-8 leading-tight">
          GARANTA AGORA SEU ACESSO POR <span className="text-red-600">R$47</span>
        </h2>
        
        <div className="flex justify-center mb-6">
          <Button href={LINKS.checkout} variant="primary" className="text-xl md:text-2xl px-12 py-8 w-full md:w-auto shadow-[0_0_50px_rgba(220,38,38,0.6)] animate-pulse">
            QUERO PARTICIPAR DO WORKSHOP AGORA
          </Button>
        </div>

        <p className="text-gray-400 text-lg md:text-xl">
          Leve sua equipe com você e coloque sua empresa na Nova Era da Inteligência Artificial.
        </p>

        <div className="mt-20 pt-10 border-t border-white/10 text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} Raffa Nunes. Todos os direitos reservados.
        </div>
      </motion.div>
    </div>
  </SectionWrapper>
);