import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Theme } from '../../types';
import { LINKS } from '../../constants';

// --- BUTTON ---
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  className?: string;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  href
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm md:text-base";
  
  const variants = {
    primary: "bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_35px_rgba(220,38,38,0.8)] border border-red-500/50",
    secondary: "bg-white text-black hover:bg-gray-100 shadow-lg",
    outline: "border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
  };

  const Component = href ? motion.a : motion.button;
  const props = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    // @ts-ignore
    <Component 
      {...props}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
      {variant === 'primary' && <ArrowRight className="w-5 h-5" />}
    </Component>
  );
};

// --- SECTION WRAPPER ---
interface SectionWrapperProps {
  theme: Theme;
  children: ReactNode;
  className?: string;
  id?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ theme, children, className = '', id }) => {
  let bgClass = '';
  let textClass = '';
  let decoClass = '';

  switch (theme) {
    case Theme.Black:
      bgClass = 'bg-black';
      textClass = 'text-white';
      decoClass = 'bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]';
      break;
    case Theme.White:
      bgClass = 'bg-white';
      textClass = 'text-black';
      decoClass = 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]';
      break;
    case Theme.Red:
      bgClass = 'bg-[#DC2626]'; // Using Tailwind Red-600 for better contrast than pure FF0000
      textClass = 'text-white';
      decoClass = 'bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:30px_30px]';
      break;
  }

  return (
    <section id={id} className={`relative py-20 md:py-32 overflow-hidden ${bgClass} ${textClass} ${className}`}>
      <div className={`absolute inset-0 pointer-events-none ${decoClass} opacity-50`} />
      {/* Glow Effect for Black Sections */}
      {theme === Theme.Black && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />
      )}
      <div className="relative container mx-auto px-4 md:px-6 max-w-7xl z-10">
        {children}
      </div>
    </section>
  );
};

// --- CARD ---
export const Card: React.FC<{ children: ReactNode; className?: string; theme?: Theme }> = ({ children, className = '', theme = Theme.Black }) => {
  const styles = theme === Theme.Black 
    ? "bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-white/10" 
    : theme === Theme.White 
      ? "bg-gray-50 border border-gray-200 hover:border-red-500/30 hover:shadow-xl"
      : "bg-black/20 border border-white/20 hover:bg-black/30";

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-6 md:p-8 rounded-2xl backdrop-blur-sm transition-all duration-300 ${styles} ${className}`}
    >
      {children}
    </motion.div>
  );
};