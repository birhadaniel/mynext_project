// lib/serviceOptions.ts
import { Service } from '@/types/form';

export const services: Service[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies.',
    benefits: [
      'Responsive designs that work on all devices',
      'Fast loading speeds for better user experience',
      'SEO-friendly code structure',
      'Secure and scalable solutions',
    ],
    icon: 'code',
    testimonial: {
      quote: 'The website they built for us increased our conversion rate by 45%!',
      author: 'Sarah Johnson',
      company: 'Bright Ideas Co.',
    },
    trustBadges: [
      { text: '5+ years experience', icon: 'badge-check' },
      { text: 'React Certified', icon: 'certificate' },
    ],
  },
  {
    id: 'seo',
    name: 'SEO Services',
    description: 'Boost your search engine rankings and drive organic traffic.',
    benefits: [
      'Keyword research and optimization',
      'Technical SEO audits',
      'Content strategy',
      'Local SEO improvements',
    ],
    icon: 'search',
    testimonial: {
      quote: 'Our organic traffic increased by 120% in just 3 months!',
      author: 'Mike Roberts',
      company: 'Urban Fitness',
    },
    trustBadges: [
      { text: 'Google Partner', icon: 'badge-check' },
      { text: 'SEO Certified', icon: 'certificate' },
    ],
  },
  {
    id: 'branding',
    name: 'Branding & Design',
    description: 'Create a memorable brand identity that resonates with your audience.',
    benefits: [
      'Logo design and visual identity',
      'Brand strategy and positioning',
      'Style guides and brand assets',
      'Packaging and marketing materials',
    ],
    icon: 'color-swatch',
    testimonial: {
      quote: 'Our rebrand helped us connect with a whole new audience segment.',
      author: 'Jessica Chen',
      company: 'Wellness Collective',
    },
    trustBadges: [
      { text: 'Design Awards', icon: 'trophy' },
      { text: 'Adobe Certified', icon: 'certificate' },
    ],
  },
  {
    id: 'content',
    name: 'Content Creation',
    description: 'Engaging content that tells your story and drives results.',
    benefits: [
      'Blog posts and articles',
      'Email newsletters',
      'Social media content',
      'Video scripts and production',
    ],
    icon: 'pencil',
    testimonial: {
      quote: 'Their content strategy doubled our email engagement rates!',
      author: 'Tom Wilson',
      company: 'Insight Analytics',
    },
    trustBadges: [
      { text: 'Published Author', icon: 'book-open' },
      { text: 'Content Marketing Certified', icon: 'certificate' },
    ],
  },
];

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id);
};