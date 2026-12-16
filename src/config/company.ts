/**
 * Central configuration for Aruvixa Tech Solutions.
 * Edit this file to update contact details, taglines, social links,
 * or your lead-capture endpoint across the entire website.
 */

export const COMPANY = {
  name: 'Aruvixa Tech Solutions',
  shortName: 'Aruvixa',
  country: 'India',
  phoneDisplay: '+91 82484 52675',
  phoneHref: 'tel:+918248452675',
  whatsappNumber: '918248452675',
  whatsappUrl: 'https://wa.me/918248452675',
  whatsappDefaultMessage:
    'Hello Aruvixa Tech Solutions, I would like to discuss a project.',
  email: 'aruvixa@aruvixa.com',
  emailHref: 'mailto:aruvixa@aruvixa.com',
  website: 'www.aruvixa.com',
  websiteUrl: 'https://www.aruvixa.com',
  tagline: 'Technology That Moves Your Business Forward',
  secondaryTagline: 'Ideas • Automation • Growth • Together',
  footerLine: 'Smart solutions for a brighter tomorrow',
  consultationTitle: 'Free 30-Minute Consultation',
  consultationDescription:
    'Discuss your goals, bottlenecks, and roadmap with our engineering and growth team—no obligation.',
  social: {
    linkedin: 'https://www.linkedin.com/company/aruvixa-tech-solutions',
    instagram: 'https://www.instagram.com/aruvixatech',
    youtube: 'https://www.youtube.com/@aruvixatech',
  },
  /**
   * Configure VITE_LEAD_ENDPOINT in your .env file (compatible with Web3Forms,
   * Formspree, or a Google Apps Script Web App URL for Google Sheets).
   */
  leadEndpoint: import.meta.env.VITE_LEAD_ENDPOINT ?? '',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY ?? '',
} as const;
