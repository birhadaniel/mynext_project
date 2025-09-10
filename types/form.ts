// types/form.ts
export interface FormValues {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  testimonial?: {
    quote: string;
    author: string;
    company?: string;
  };
  icon: string; // CSS class for icon
  trustBadges?: {
    text: string;
    icon?: string;
  }[];
}

export interface FAQ {
  question: string;
  answer: string;
}