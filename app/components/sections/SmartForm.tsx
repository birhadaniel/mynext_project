// app/components/sections/SmartForm.tsx
'use client';

import { useFormik } from 'formik';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formSchema, budgetOptions, timelineOptions } from '@/lib/formSchema';
import { services } from '@/lib/serviceOptions';
import { FormValues } from '@/types/form';
import Input from '../ui/Input';
import Select from '../ui/Select';
import TextArea from '../ui/TextArea';
import Button from '../ui/Button';

export default function SmartForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const initialValues: FormValues = {
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema: formSchema,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        // In a real app, this would send data to an API endpoint
        // For demonstration, we'll simulate a successful submission
        console.log('Form values:', values);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setFormSubmitted(true);
        resetForm();
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setFormSubmitted(false);
        }, 5000);
      } catch (error) {
        console.error('Form submission error:', error);
        setFormError('Something went wrong. Please try again later.');
        
        // Reset error message after 5 seconds
        setTimeout(() => {
          setFormError('');
        }, 5000);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const serviceOptions = services.map(service => ({
    value: service.id,
    label: service.name,
  }));

  const showBudgetAndTimeline = formik.values.service && formik.values.service !== 'contact';

  return (
    <section id="contact-form" className="section bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Started Today
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fill out the form below and we will get back to you within 24 hours.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            {/* Success message */}
            <AnimatePresence>
              {formSubmitted && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6"
                >
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Thank you! Your message has been sent successfully.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error message */}
            <AnimatePresence>
              {formError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6"
                >
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{formError}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={formik.handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  id="name"
                  name="name"
                  type="text"
                  label="Full Name*"
                  placeholder="Your name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address*"
                  placeholder="you@example.com"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  label="Phone Number*"
                  placeholder="(555) 123-4567"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phone && formik.errors.phone ? formik.errors.phone : undefined}
                />

                <Input
                  id="company"
                  name="company"
                  type="text"
                  label="Company Name"
                  placeholder="Your company (optional)"
                  value={formik.values.company}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.company && formik.errors.company ? formik.errors.company : undefined}
                />
              </div>

              <div className="mb-6">
                <Select
                  id="service"
                  name="service"
                  label="Service Interested In*"
                  options={serviceOptions}
                  value={formik.values.service}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.service && formik.errors.service ? formik.errors.service : undefined}
                />
              </div>

              {/* Conditional fields based on service selection */}
              <AnimatePresence>
                {showBudgetAndTimeline && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <Select
                        id="budget"
                        name="budget"
                        label="Budget Range*"
                        options={budgetOptions}
                        value={formik.values.budget}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.budget && formik.errors.budget ? formik.errors.budget : undefined}
                      />

                      <Select
                        id="timeline"
                        name="timeline"
                        label="Preferred Timeline*"
                        options={timelineOptions}
                        value={formik.values.timeline}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.timeline && formik.errors.timeline ? formik.errors.timeline : undefined}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mb-6">
                <TextArea
                  id="message"
                  name="message"
                  label="Additional Details"
                  placeholder="Tell us more about your project or needs"
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.message && formik.errors.message ? formik.errors.message : undefined}
                />
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={formik.isSubmitting}
                  className="w-full md:w-auto px-8"
                >
                  {formik.isSubmitting ? 'Submitting...' : 'Submit Request'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}