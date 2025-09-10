import * as Yup from 'yup'

export const formSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Name is required'),
  
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  
  companySize: Yup.string()
    .oneOf(['1-10', '11-50', '51-200', '201-500', '501+'], 'Please select a valid company size')
    .required('Company size is required'),
  
  industry: Yup.string()
    .oneOf(['technology', 'healthcare', 'finance', 'education', 'retail', 'other'], 'Please select a valid industry')
    .required('Industry is required'),
  
  needsCustomization: Yup.string()
    .oneOf(['yes', 'no'], 'Please select yes or no')
    .required('Please indicate if you need customization'),
  
  customizationDetails: Yup.string()
    .when('needsCustomization', {
      is: 'yes',
      then: () => Yup.string()
        .min(10, 'Please provide at least 10 characters of detail')
        .required('Please describe your customization needs'),
      otherwise: () => Yup.string(),
    }),
  
  budget: Yup.string()
    .oneOf(['less-than-1000', '1000-5000', '5000-10000', 'more-than-10000', ''], 'Please select a valid budget range')
    .when(['industry', 'companySize'], {
      is: (industry: string, companySize: string) => industry && companySize,
      then: () => Yup.string().required('Budget is required when industry and company size are provided'),
      otherwise: () => Yup.string(),
    }),
  
  timeline: Yup.string()
    .oneOf(['immediately', '1-3-months', '3-6-months', 'more-than-6-months', ''], 'Please select a valid timeline')
    .when(['industry', 'companySize'], {
      is: (industry: string, companySize: string) => industry && companySize,
      then: () => Yup.string().required('Timeline is required when industry and company size are provided'),
      otherwise: () => Yup.string(),
    }),
  
  additionalInfo: Yup.string()
    .max(500, 'Additional information must be less than 500 characters'),
})