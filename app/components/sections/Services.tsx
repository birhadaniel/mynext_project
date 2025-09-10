'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '@/lib/serviceOptions';
import ServicePopup from './ServicePopup';
import { classNames } from '@/lib/utils';
import { Service } from '@/types/form';

export default function Services() {
  const [activeTab, setActiveTab] = useState(services[0].id);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <section id="services" className="section bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Expert Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer specialized solutions to help your business grow. Select a service to learn more.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={classNames(
                "px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all",
                activeTab === service.id
                  ? "bg-primary-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              )}
            >
              {service.name}
            </button>
          ))}
        </div>

        {/* Service Content */}
        <div className="mt-8 bg-gray-50 rounded-2xl p-6 md:p-8 shadow-sm">
          <AnimatePresence mode="wait">
            {services.map(
              (service) =>
                activeTab === service.id && (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid md:grid-cols-2 gap-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {service.name}
                      </h3>
                      <p className="text-gray-700 mb-6">{service.description}</p>
                      
                      <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                      <ul className="space-y-2 mb-6">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <svg
                              className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0"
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

                      <div className="flex flex-wrap gap-3 mb-6">
                        {service.trustBadges?.map((badge, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                          >
                            <svg
                              className="h-4 w-4 mr-1 text-primary-600"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {badge.text}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 mt-6">
                        <button
                          onClick={() => handleOpenModal(service)}
                          className="btn btn-secondary"
                        >
                          Learn More
                        </button>
                        
                        <a
                          href="#contact-form"
                          onClick={() => {
                            // Pre-select this service in the form
                            const formServiceSelect = document.getElementById('service') as HTMLSelectElement;
                            if (formServiceSelect) {
                              formServiceSelect.value = service.id;
                            }
                          }}
                          className="btn btn-primary"
                        >
                          Get Started
                        </a>
                      </div>
                    </div>
                    
                    <div>
                      {service.testimonial && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                          <svg
                            className="h-8 w-8 text-primary-400 mb-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                          <p className="text-gray-700 mb-4">{service.testimonial.quote}</p>
                          <div>
                            <p className="font-medium text-gray-900">
                              {service.testimonial.author}
                            </p>
                            {service.testimonial.company && (
                              <p className="text-sm text-gray-500">
                                {service.testimonial.company}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-6 p-6 bg-primary-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Why Choose Our {service.name}?
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start">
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
                            <span>Proven track record of success</span>
                          </li>
                          <li className="flex items-start">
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
                            <span>Customized strategies for your specific needs</span>
                          </li>
                          <li className="flex items-start">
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
                            <span>Transparent communication and reporting</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Service Modal */}
      <ServicePopup
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedService}
      />
    </section>
  );
}