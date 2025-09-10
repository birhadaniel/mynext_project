
import { motion } from 'framer-motion';
// import Image from 'next/image';

const trustItems = [
  {
    number: '10+',
    label: 'Years Experience',
  },
  {
    number: '500+',
    label: 'Projects Completed',
  },
  {
    number: '98%',
    label: 'Client Satisfaction',
  },
  {
    number: '24/7',
    label: 'Support Available',
  },
];

const clients = [
  { name: 'Company 1', logo: '/company1.svg' },
  { name: 'Company 2', logo: '/company2.svg' },
  { name: 'Company 3', logo: '/company3.svg' },
  { name: 'Company 4', logo: '/company4.svg' },
  { name: 'Company 5', logo: '/company5.svg' },
];

export default function TrustSignals() {
  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Businesses Like Yours
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their businesses with our expertise.
          </p>
        </div>

        {/* Trust metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 text-center shadow-sm"
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {item.number}
              </div>
              <div className="text-gray-700">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mb-16 bg-white rounded-2xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/3">
              <div className="relative w-64 h-64 mx-auto">
                <div className="absolute inset-0 rounded-full bg-primary-100" />
                <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-primary-500 to-primary-300" />
                <div className="absolute inset-4 rounded-full bg-white flex items-center justify-center">
                  <svg
                    className="w-24 h-24 text-primary-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="md:w-2/3">
              <blockquote className="text-lg md:text-xl text-gray-700 mb-6">
                Working with this team transformed our online presence. They delivered beyond our expectations and were incredibly responsive throughout the entire process. The results speak for themselves - our leads have increased by 200% since launch
              </blockquote>
              <div>
                <div className="font-medium text-gray-900">Jennifer Adams</div>
                <div className="text-gray-600">CEO, Innovate Solutions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Client logos */}
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-700 mb-8">
            Trusted by leading companies
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-200"
              >
                {/* We would typically use actual logo images here */}
                <div className="text-gray-400 font-medium">
                  {client.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}