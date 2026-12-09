import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface Stat {
  id: number;
  value: string;
  label: string;
  suffix?: string;
}

export interface Machine {
  id: string;
  name: string;
  highlight: string;
  shortDescription: string;
  longDescription?: string;
  simulatorType: 'Backhoe' | 'FrontShovel' | 'Dumper' | 'Other';
  audience: 'Beginner' | 'Intermediate' | 'Professional';
  imageUrl: string;
  gallery?: string[];
  videoUrl?: string;
  parallaxAsset?: string;
  showInHomepage?: boolean;
  featured?: boolean;
  durationDays?: number;
  difficultyLevel?: 'beginner' | 'intermediate' | 'pro';
  skills?: string[];
  certificate?: boolean;
  simulationType?: 'cockpit' | 'desktop' | 'hybrid';
  suitableForCompanies?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Sector {
  id: string;
  title: string;
  description: string;
  extraDescription: string;
  icon: LucideIcon;
  machines: Machine[];
  color: string;
  backgroundImage: string;
}

export interface HSEPoint {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ContactNumber {
  id: string;
  label: string;
  number: string;
  icon: LucideIcon;
  color: string;
}

export interface RevealProps {
  children: ReactNode;
  animation?: 'fade-up' | 'scale-in' | 'slide-right';
  delay?: number;
  className?: string;
}

export interface JourneyStep {
  id: number;
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
}

export interface Course {
  id: string;
  title: string;
  startDate: string;
  wilaya: string;
  academyName: string;
  duration: string;
  status: 'open' | 'full' | 'closing_soon';
}
