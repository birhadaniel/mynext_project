// app/components/sections/Hero.tsx
import { motion } from 'framer-motion';
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_TAGLINE } from '@/lib/utils';
import { PhoneIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-primary-50 to-white pt-20 pb-16 overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="mb-6 flex justify-center">
            <Image
              src="/logo.png"
              alt={BUSINESS_NAME}
              width={180}
              height={60}
              className="h-12 w-auto"
            />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get More Clients with a <span className="text-primary-600">Smart Approach</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {BUSINESS_TAGLINE} Professional services to boost your business growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#services"
              className="btn btn-primary px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Explore Services
            </Link>
            
            <Link
              href={`tel:${BUSINESS_PHONE.replace(/\D/g, '')}`}
              className="btn btn-secondary flex items-center justify-center gap-2"
            >
              
              <PhoneIcon className="h-5 w-5 text-primary-600" />
              <span>{BUSINESS_PHONE}</span>
            </Link>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600" />
      
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-primary-100 rounded-full opacity-50 blur-3xl" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-50 rounded-full opacity-40 blur-3xl" />
    </section>
  );
}