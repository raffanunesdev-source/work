import { LucideIcon } from 'lucide-react';

export interface SectionProps {
  id?: string;
}

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  variant?: 'dark' | 'light' | 'red';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export enum Theme {
  Black = 'black',
  White = 'white',
  Red = 'red',
}