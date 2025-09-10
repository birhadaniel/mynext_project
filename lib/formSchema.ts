// lib/formSchema.ts
import * as Yup from 'yup';

export const formSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name is too short')
    .max(50, 'Name is too long')
    .required('Name is required'),
    
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
    
  phone: Yup.string()
    .matches(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid phone number'
    )
    .required('Phone number is required'),
    
  company: Yup.string()
    .max(100, 'Company name is too long'),
    
  service: Yup.string()
    .required('Please select a service'),
    
  budget: Yup.string()
    .when('service', {
      is: (service: string) => service !== 'contact',
      then: (schema) => schema.required('Please select a budget range'),
      otherwise: (schema) => schema.optional(),
    }),
    
  timeline: Yup.string()
    .when('service', {
      is: (service: string) => service !== 'contact',
      then: (schema) => schema.required('Please select a timeline'),
      otherwise: (schema) => schema.optional(),
    }),
    
  message: Yup.string()
    .max(500, 'Message is too long')
});

export const budgetOptions = [
  { value: 'under-5k', label: 'Under $5,000' },
  { value: '5k-10k', label: '$5,000 - $10,000' },
  { value: '10k-25k', label: '$10,000 - $25,000' },
  { value: 'over-25k', label: 'Over $25,000' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const timelineOptions = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: '1-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: '6-plus-months', label: '6+ months' },
  { value: 'ongoing', label: 'Ongoing support' },
];