import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, TrendingUp, Users, Brain, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { SectionWrapper, Button, Card } from './ui/LayoutComponents';
import { Theme } from '../types';
import { LEARNING_POINTS, HARD_TRUTH_POINTS, COMPETITOR_ACTIONS, LINKS } from '../constants';

export const IntroVideoSection = () => (
  <SectionWrapper theme={Theme.Black} className="pt-28 md:pt-32">
    <div className="max-w-4xl mx-auto text-center">
      <div className="relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-[0_0_30px_rgba(220,38,38,0.15)]">
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-red-600/20 to-transparent pointer-events-none" />
        <h1 className="relative font-display text-2xl md:text-4xl font-black tracking-tight leading-snug">
          APRENDA AS FERRAMENTES DE I.A E JÁ GARANTA SEU INGRESSO PARA O WORKSHOP DE I.A
        </h1>
        <div className="relative mt-4 h-1 w-24 mx-auto bg-red-600 rounded-full" />
      </div>
      <div className="mt-8">
        <div className="group relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/10 ring-1 ring-white/10 shadow-2xl shadow-red-600/10 transition-all duration-300 hover:ring-red-500/40 hover:shadow-red-600/20">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,#ffffff10_0,transparent_45%),radial-gradient(circle_at_70%_80%,#ffffff06_0,transparent_35%)]" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-transparent to-transparent" />
          <iframe
            src="https://www.youtube.com/embed/b8xjc2ZkiPU"
            title="SALA DE NEGÓCIOS - I.A PARA EMPRESAS"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
          <div className="absolute inset-x-0 top-0 px-4 py-3 flex items-center justify-between text-white/80 text-sm bg-black/30 backdrop-blur-sm pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>Assistir agora</span>
            </div>
            <span className="text-white/60">YouTube</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  </SectionWrapper>
);

// --- HERO SECTION (DOBRA 1) ---
export const Hero = () => (
  <SectionWrapper theme={Theme.Black} className="min-h-screen flex items-center justify-center pt-32 pb-20">
    <div className="text-center flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/50 text-red-500 font-bold tracking-widest text-xs md:text-sm uppercase mb-8"
      >
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        Workshop Online & Ao Vivo
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-display text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6"
      >
        I.A PARA NEGÓCIOS <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white">DA NOVA ERA</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-lg md:text-2xl text-gray-400 max-w-3xl mb-10 font-light"
      >
        Transforme seu Negócio em uma Máquina Inteligente que Funciona Mesmo Sem Você em Apenas 2 Dias.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col md:flex-row items-center gap-6"
      >
        <Button href={LINKS.checkout} variant="primary" className="text-lg px-10 py-5">
          QUERO ENTRAR NO WORKSHOP (R$47)
        </Button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500 uppercase tracking-wider font-semibold"
      >
        <span className="flex items-center gap-2"><CheckCircle2 className="text-red-600" size={16} /> 100% Online</span>
        <span className="flex items-center gap-2"><CheckCircle2 className="text-red-600" size={16} /> 2 Dias Intensivos</span>
        <span className="flex items-center gap-2"><CheckCircle2 className="text-red-600" size={16} /> Certificado Incluso</span>
      </motion.div>
    </div>
  </SectionWrapper>
);

// --- WHAT YOU LEARN (DOBRA 2) ---
export const LearnSection = () => (
  <SectionWrapper theme={Theme.White}>
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-display font-black mb-4">
        ⚡ O QUE VOCÊ VAI DOMINAR
      </h2>
      <p className="text-xl text-gray-600">Em 2 dias de imersão total com sua equipe.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {LEARNING_POINTS.map((point, i) => (
        <Card key={i} theme={Theme.White} className="group">
          <Bot className="w-10 h-10 text-red-600 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-lg font-bold leading-tight">{point}</h3>
        </Card>
      ))}
    </div>

    <div className="mt-12 text-center">
      <Button href={LINKS.checkout} variant="primary" className="shadow-none">
        QUERO AUTOMATIZAR MEU NEGÓCIO COM IA
      </Button>
    </div>
  </SectionWrapper>
);

// --- NARRATIVE (DOBRA 3) ---
export const NarrativeSection = () => (
  <SectionWrapper theme={Theme.Red}>
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl md:text-5xl font-display font-black mb-6 leading-tight">
          O MUNDO MUDOU.<br />
          SEU NEGÓCIO VAI FICAR PARA TRÁS?
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-6 font-medium">
          A I.A que antes era privilégio das Big Techs agora está na sua mão.
          <strong className="block mt-2 text-white bg-black/20 p-2 rounded">2025 é o último ano em que utilizar IA ainda é um diferencial — a partir de 2026 será obrigatório.</strong>
        </p>
        <div className="space-y-4 text-white/80">
          <p>Você tem dois caminhos:</p>
          <div className="flex items-center gap-3 font-bold text-white bg-black/10 p-4 rounded-lg">
            <TrendingUp size={24} /> <span>Acompanhar a Nova Era</span>
          </div>
          <div className="flex items-center gap-3 font-bold text-white bg-black/10 p-4 rounded-lg">
            <XCircle size={24} /> <span>Virar o próximo BD (Bocó Digital)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
         <Card theme={Theme.Red}>
            <div className="text-4xl md:text-6xl font-black mb-2">U$ 391 bi</div>
            <div className="text-white/80 uppercase tracking-widest text-sm">Movimentados pela IA</div>
         </Card>
         <Card theme={Theme.Red}>
            <div className="text-4xl md:text-6xl font-black mb-2">132%</div>
            <div className="text-white/80 uppercase tracking-widest text-sm">Crescimento ao ano</div>
         </Card>
      </div>
    </div>
  </SectionWrapper>
);

// --- HARD TRUTH (DOBRA 4) ---
export const HardTruthSection = () => (
  <SectionWrapper theme={Theme.Black}>
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-display font-black text-center mb-16">
        A <span className="text-red-600">DURA VERDADE</span> SOBRE O SEU NEGÓCIO
        <span className="block text-lg font-normal text-gray-500 mt-4">(Que ninguém te conta)</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {HARD_TRUTH_POINTS.map((item, i) => (
          <motion.div 
            key={i}
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -20 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4"
          >
            <div className="p-2 bg-red-600/10 rounded-lg text-red-500 shrink-0">
              <ShieldAlert size={24} />
            </div>
            <p className="text-lg font-medium text-gray-300">{item}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 p-8 border border-red-600/30 bg-red-600/5 rounded-2xl text-center">
        <p className="text-xl md:text-2xl font-bold">
          👉 Nada disso é sua culpa. Mas é sua <span className="text-red-500 underline decoration-wavy">responsabilidade</span> corrigir AGORA.
        </p>
      </div>
    </div>
  </SectionWrapper>
);

// --- COMPETITORS (DOBRA 5) ---
export const CompetitorsSection = () => (
  <SectionWrapper theme={Theme.White}>
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-5xl font-display font-black mb-4">
        ENQUANTO VOCÊ PENSA...
      </h2>
      <p className="text-xl text-gray-500">Seus concorrentes já estão agindo.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {COMPETITOR_ACTIONS.map((action, i) => (
        <Card key={i} theme={Theme.White} className="border-l-4 border-l-red-600">
           <p className="text-lg font-semibold">{action}</p>
        </Card>
      ))}
    </div>

    <div className="mt-12 flex justify-center">
      <div className="inline-block px-6 py-2 bg-gray-100 rounded-full text-xs font-bold text-gray-500 tracking-widest uppercase">
        Baseado em dados de McKinsey, Gartner, IBM e PwC
      </div>
    </div>
  </SectionWrapper>
);

// --- USE CASES (DOBRA 6) ---
export const UseCasesSection = () => {
  const cases = [
    { title: "Marketing", desc: "Conteúdos 3x mais fortes, campanhas precisas, análises preditivas" },
    { title: "Vendas", desc: "Qualificação automática, scripts inteligentes, previsões de receita" },
    { title: "Operações", desc: "Processos 30% mais eficientes, erros reduzidos em 40%" },
    { title: "Suporte", desc: "Atendimento 24/7, resolução rápida, detecção preventiva de churn" },
    { title: "Recrutamento", desc: "Encontrar talentos invisíveis, reduzir rotatividade drasticamente" },
  ];

  return (
    <SectionWrapper theme={Theme.Red}>
       <h2 className="text-3xl md:text-5xl font-display font-black text-center mb-16">
          COMO O MERCADO USA <span className="text-black bg-white px-2">HOJE</span>
       </h2>
       
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
         {cases.map((c, i) => (
           <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-black/20 border border-white/10 p-6 rounded-xl backdrop-blur-md"
           >
             <h3 className="text-xl font-bold mb-3 text-white border-b border-white/20 pb-2">{c.title}</h3>
             <p className="text-white/80 text-sm leading-relaxed">{c.desc}</p>
           </motion.div>
         ))}
       </div>

       <p className="text-center mt-12 text-xl font-bold text-white/90">
         👉 E tudo isso você vai aprender na prática em 2 dias.
       </p>
    </SectionWrapper>
  );
};
