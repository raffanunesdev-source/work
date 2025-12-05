import React from 'react';
import { 
  Hero, 
  LearnSection, 
  NarrativeSection, 
  HardTruthSection, 
  CompetitorsSection, 
  UseCasesSection 
} from './components/SectionsPart1';
import { 
  AudienceSection, 
  PricingSection, 
  ReplaySection, 
  MentorSection,
  GuaranteeSection, 
  FAQSection, 
  FinalCTASection 
} from './components/SectionsPart2';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-black min-h-screen selection:bg-red-600 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-red-600 origin-left z-50"
        style={{ scaleX }}
      />

      <main>
        <Hero />
        <LearnSection />
        <NarrativeSection />
        <HardTruthSection />
        <CompetitorsSection />
        <UseCasesSection />
        <AudienceSection />
        {/* DetailsSection removed as requested */}
        <PricingSection />
        <ReplaySection />
        <MentorSection />
        <GuaranteeSection />
        <FAQSection />
        <FinalCTASection />
      </main>
    </div>
  );
}

export default App;
