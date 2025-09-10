// app/components/sections/ServicePopup.tsx
import Modal from '../ui/Modal';
import { Service } from '@/types/form';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

interface ServicePopupProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

export default function ServicePopup({ isOpen, onClose, service }: ServicePopupProps) {
  if (!service) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={service.name}
      size="lg"
    >
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h4 className="text-lg font-semibold mb-3">Overview</h4>
          <p className="text-gray-700 mb-6">{service.description}</p>
          
          <h4 className="text-lg font-semibold mb-3">What is Included</h4>
          <ul className="space-y-2 mb-6">
            {service.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start">
                <svg
                  className="h-5 w-5 text-primary-600 mr-2 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-lg font-semibold mb-3">Our Process</h4>
          <ol className="relative border-l border-gray-200 ml-3 mb-6">
            <li className="mb-6 ml-6">
              <span className="absolute flex items-center justify-center w-8 h-8 bg-primary-100 rounded-full -left-4 ring-4 ring-white">
                <span className="text-primary-800 font-bold">1</span>
              </span>
              <h3 className="font-semibold text-gray-900">Discovery & Planning</h3>
              <p className="text-gray-600">We start by understanding your needs and goals.</p>
            </li>
            <li className="mb-6 ml-6">
              <span className="absolute flex items-center justify-center w-8 h-8 bg-primary-100 rounded-full -left-4 ring-4 ring-white">
                <span className="text-primary-800 font-bold">2</span>
              </span>
              <h3 className="font-semibold text-gray-900">Strategy & Execution</h3>
              <p className="text-gray-600">We develop and implement a customized solution.</p>
            </li>
            <li className="ml-6">
              <span className="absolute flex items-center justify-center w-8 h-8 bg-primary-100 rounded-full -left-4 ring-4 ring-white">
                <span className="text-primary-800 font-bold">3</span>
              </span>
              <h3 className="font-semibold text-gray-900">Review & Optimize</h3>
              <p className="text-gray-600">We continuously measure results and make improvements.</p>
            </li>
          </ol>
          
          {service.testimonial && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="italic text-gray-700 mb-2">{service.testimonial.quote}</p>
              <p className="font-medium text-gray-900">— {service.testimonial.author}</p>
              {service.testimonial.company && (
                <p className="text-sm text-gray-500">{service.testimonial.company}</p>
              )}
            </div>
          )}
        </motion.div>
      </div>
      
      <div className="mt-8 flex justify-end gap-4">
        <Button
          variant="secondary"
          onClick={onClose}
        >
          Close
        </Button>
        <a
          href="#contact-form"
          onClick={() => {
            const formServiceSelect = document.getElementById('service') as HTMLSelectElement;
            if (formServiceSelect) {
              formServiceSelect.value = service.id;
            }
            onClose();
          }}
        >
          <Button variant="primary">
            Get Started
          </Button>
        </a>
      </div>
    </Modal>
  );
}