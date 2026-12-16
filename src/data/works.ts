import type { ServiceCategoryId } from './services';
import cakeGalleryImage from '../../Images/Lapatisserie-cake-gallery.webp';
import orderCalendarImage from '../../Images/Lapatisserie-custom-order-calendar.webp';
import adminDashboardImage from '../../Images/Lapatisserie-admin-dashboard.webp';
import companiesBrainImage from '../../Images/CompaniesBrain-AI-workspace.webp';
import kyroAiImage from '../../Images/KyroAI-Legal-RAG.png';
import businessOperationsImage from '../../Images/Business Operations & CRM Portal.png';
import aiSupportImage from '../../Images/AI Support Assistant.png';
import ecommerceImage from '../../Images/E-Commerce Platform.png';
import fieldServiceImage from '../../Images/Field Service Mobile App.png';
import socialMediaImage from '../../Images/Social Media Growth System.png';
import technicalSeoImage from '../../Images/Technical SEO.png';
import invoiceAutomationImage from '../../Images/Invoice Automation.png';
import cloudSecurityImage from '../../Images/Cloud Security Assessment.png';

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  isSample: boolean;
  contributors?: string[];
  shortDescription: string;
  problem: string;
  approach: string;
  solution: string;
  technologies: string[];
  results: string[];
  resultNote?: string;
  accentHex: string;
  image?: string;
  previewType:
    | 'dashboard'
    | 'commerce'
    | 'mobile'
    | 'social'
    | 'seo'
    | 'chatbot'
    | 'automation'
    | 'security';
  screenshots: {
    title: string;
    caption: string;
    image?: string;
  }[];
}

export const WORKS: WorkItem[] = [
  {
    id: 'work-lapatisserie',
    slug: 'lapatisserie-cake-ordering-platform',
    title: 'La Patisserie Madras Custom Cake Ordering',
    category: 'software',
    categoryLabel: 'Software Development',
    isSample: false,
    contributors: ['Venkateshwaran'],
    image: '/projects/lapatisserie.png',
    shortDescription:
      'A cake ordering platform with custom cake requests, an admin calendar and dashboard, downloadable Excel reports, and WhatsApp billing.',
    problem:
      'Cake orders received across calls and messages were difficult to track, customise consistently and convert into accurate bills and reports.',
    approach:
      'Designed a straightforward customer order journey and paired it with a structured administration workflow for order status, custom requirements and delivery details.',
    solution:
      'Built online ordering for standard and custom cakes, with an admin dashboard, a calendar for pickup or on-site setup orders, a cake gallery, downloadable Excel reports, and WhatsApp bill delivery.',
    technologies: ['React', 'TypeScript', 'Order Management', 'Excel Reports', 'WhatsApp Business'],
    results: [
      'Online and custom cake orders managed in one admin workflow',
      'Calendar and dashboard views for confirmation and fulfilment',
      'Downloadable Excel reports and WhatsApp bill delivery',
    ],
    accentHex: '#EC4899',
    previewType: 'commerce',
    screenshots: [
      {
        title: 'Custom Order Calendar',
        caption: 'Calendar view for pickup or on-site setup orders.',
        image: orderCalendarImage,
      },
      {
        title: 'Order Admin Dashboard',
        caption: 'Order and payment details are redacted to protect customer privacy.',
        image: adminDashboardImage,
      },
      {
        title: 'Custom Cake Gallery',
        caption: 'Personalized names and messages are obscured in these cake examples.',
        image: cakeGalleryImage,
      },
    ],
  },
  {
    id: 'work-companies-brain',
    slug: 'companies-brain-knowledge-assistant',
    title: 'Companies Brain',
    category: 'ai',
    categoryLabel: 'AI Tools & Solutions',
    isSample: false,
    image: companiesBrainImage,
    shortDescription:
      'A company knowledge workspace that organises business data and answers detailed questions through an intelligent chat interface.',
    problem:
      'Company information is commonly spread across documents, spreadsheets and team knowledge, making important answers slow to find and difficult to verify.',
    approach:
      'Created a single knowledge workspace for company details and information, with a conversational interface designed around natural questions and fast retrieval.',
    solution:
      'Built a centralised company information system where teams can add business data and ask questions in chat to receive clear, relevant results from the knowledge base.',
    technologies: ['AI Chat', 'Knowledge Base', 'Document Management', 'TypeScript', 'Semantic Search'],
    results: [
      'Centralised company details and data',
      'Fast question answering through chat',
      'Easier access to internal business information',
    ],
    accentHex: '#8B5CF6',
    previewType: 'chatbot',
    screenshots: [
      { title: 'Company Knowledge Workspace', caption: 'Organised business details, documents and structured data' },
      { title: 'AI Question Interface', caption: 'Natural language questions with relevant answers' },
      { title: 'Business Information Results', caption: 'Clear insights from the complete company knowledge base' },
    ],
  },
  {
    id: 'work-kyroai',
    slug: 'kyroai-legal-rag-assistant',
    title: 'KyroAI Legal RAG Assistant',
    category: 'ai',
    categoryLabel: 'AI Tools & Solutions',
    isSample: false,
    contributors: ['Kavya Chalichemmala'],
    image: kyroAiImage,
    shortDescription:
      'A retrieval-augmented assistant that explains legal topics in plain language, cites supporting sources, and flags answers that need verification.',
    problem:
      'Finding clear, source-backed explanations of legal topics can be difficult when information is spread across lengthy legal materials.',
    approach:
      'KyroAI retrieves relevant legal context for each question and uses it to draft a concise response with source references and a verification reminder.',
    solution:
      'The chat experience answers legal-information questions, shows citations, and calls out when supporting evidence was not retrieved. It is designed to inform, not replace advice from a qualified legal professional.',
    technologies: ['Retrieval-Augmented Generation (RAG)', 'Legal Q&A', 'Source Citations', 'Answer Verification'],
    results: [
      'Reported 98% answer accuracy on legal questions.',
      'Responses include source references and verification notes.',
    ],
    resultNote:
      'The 98% figure was supplied by the project team; its evaluation methodology was not provided. It is not a legal-accuracy guarantee. KyroAI provides legal information, not legal advice.',
    accentHex: '#8B5CF6',
    previewType: 'chatbot',
    screenshots: [],
  },
  {
    id: 'work-1',
    slug: 'operations-crm-management-portal',
    title: 'Unified Business Operations & CRM Portal',
    category: 'software',
    categoryLabel: 'Software Development',
    isSample: true,
    shortDescription:
      'A centralized web platform uniting lead pipelines, GST-ready invoicing, inventory alerts, and role-based team dashboards.',
    problem:
      'Growing service and distribution teams often rely on disconnected spreadsheets, causing missed follow-ups, duplicate billing entries, and zero real-time visibility for leadership.',
    approach:
      'Mapped core operational handoffs between sales, billing, and fulfilment before designing a unified data model and scoped role permissions.',
    solution:
      'Engineered a custom browser-based ERP/CRM with role-based workspaces, automated invoice PDF generation, GST-ready tax fields, and real-time pipeline analytics.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#3B82F6',
    image: businessOperationsImage,
    previewType: 'dashboard',
    screenshots: [
      { title: 'Executive Pipeline Overview', caption: 'Live deal stages and monthly billing summary' },
      { title: 'Automated Billing & GST Ledger', caption: 'One-click invoice generation and payment tracking' },
      { title: 'Role-Based Staff Workspace', caption: 'Scoped views for sales, operations, and finance' },
    ],
  },
  {
    id: 'work-2',
    slug: 'ai-customer-support-assistant',
    title: 'Knowledge-Grounded AI Support Assistant',
    category: 'ai',
    categoryLabel: 'AI Tools & Solutions',
    isSample: true,
    shortDescription:
      '24/7 customer assistant grounded on approved documentation with structured lead capture and seamless human handoff.',
    problem:
      'Support teams spent hours each day answering repetitive onboarding, pricing, and status questions before reaching complex customer tickets.',
    approach:
      'Indexed verified product documentation with strict citation boundaries and defined clear confidence thresholds for human escalation.',
    solution:
      'Deployed a retrieval-grounded AI assistant that answers approved FAQs accurately, captures qualified enquiries, and escalates nuanced tickets with a full summary.',
    technologies: ['Gemini / LLM APIs', 'Vector Retrieval', 'TypeScript', 'Webhooks'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#10B981',
    image: aiSupportImage,
    previewType: 'chatbot',
    screenshots: [
      { title: 'Grounded Conversation Flow', caption: 'Accurate replies sourced from approved docs' },
      { title: 'Human Escalation Summary', caption: 'Clean ticket handoff with conversation recap' },
    ],
  },
  {
    id: 'work-3',
    slug: 'multi-vendor-ecommerce-storefront',
    title: 'Direct-to-Consumer E-Commerce Platform',
    category: 'software',
    categoryLabel: 'Software Development',
    isSample: true,
    shortDescription:
      'High-speed storefront with variant catalog filtering, UPI/card checkout flow, and automated order notifications.',
    problem:
      'Off-the-shelf templates suffered from sluggish mobile load times, rigid shipping rules, and checkout drop-offs on budget smartphones.',
    approach:
      'Prioritized sub-second catalog filtering, compact mobile asset payloads, and a friction-free slide-out cart and checkout flow.',
    solution:
      'Built a mobile-first storefront with instant attribute filtering, address validation, payment gateway webhooks, and a streamlined inventory admin console.',
    technologies: ['React', 'Vite', 'Express', 'Payment Gateway API', 'Redis'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#3B82F6',
    image: ecommerceImage,
    previewType: 'commerce',
    screenshots: [
      { title: 'Mobile-First Product Catalog', caption: 'Instant category and attribute filtering' },
      { title: 'Streamlined Checkout Drawer', caption: 'Address validation and UPI-ready payment flow' },
    ],
  },
  {
    id: 'work-4',
    slug: 'field-service-mobile-companion',
    title: 'Field Service & Attendance Mobile App',
    category: 'software',
    categoryLabel: 'Software Development',
    isSample: true,
    shortDescription:
      'Cross-platform mobile application for technician job checklists, photo proof uploads, and offline-resilient sync.',
    problem:
      'On-site technicians reported job completions through ad-hoc chat messages, making audit trails and client sign-offs slow and error-prone.',
    approach:
      'Designed an offline-first mobile workflow tailored for low-connectivity field sites with minimal taps per job update.',
    solution:
      'Created a companion mobile app featuring route-ordered job cards, digital client sign-off, queued background sync, and live office visibility.',
    technologies: ['React Native', 'TypeScript', 'REST APIs', 'Cloud Storage'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#3B82F6',
    image: fieldServiceImage,
    previewType: 'mobile',
    screenshots: [
      { title: 'Daily Technician Schedule', caption: 'Route-ordered visits and priority status' },
      { title: 'Digital Sign-Off Screen', caption: 'Instant completion report synced to office' },
    ],
  },
  {
    id: 'work-5',
    slug: 'b2b-social-content-growth-engine',
    title: 'Social Media & Short-Form Video Growth System',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    isSample: true,
    shortDescription:
      'Structured monthly content engine combining educational reels, carousel systems, and conversion-tracked retargeting.',
    problem:
      'Inconsistent posting and generic promotional graphics resulted in low engagement and unpredictable inbound leads from social channels.',
    approach:
      'Established a repeatable visual identity system and paired educational short-form scripts with intent-based remarketing.',
    solution:
      'Launched a cohesive social content calendar, modular design templates, and tracked Meta and Google remarketing funnels.',
    technologies: ['Content Strategy', 'Meta Ads Manager', 'Creative Systems', 'GA4'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#8B5CF6',
    image: socialMediaImage,
    previewType: 'social',
    screenshots: [
      { title: 'Brand Visual Grid System', caption: 'Consistent typography and post templates' },
      { title: 'Monthly Attribution Report', caption: 'Lead cost and channel conversion breakdown' },
    ],
  },
  {
    id: 'work-6',
    slug: 'technical-local-seo-overhaul',
    title: 'Technical SEO & Organic Lead Architecture',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    isSample: true,
    shortDescription:
      'Full site architecture cleanup, structured schema markup, and high-intent service landing pages.',
    problem:
      'Core service pages were buried behind thin copy, slow scripts, and missing structured metadata, limiting organic discovery.',
    approach:
      'Audited crawlability, Core Web Vitals, and search intent mapping across every core service offering.',
    solution:
      'Restructured URL hierarchy, implemented JSON-LD schema, improved page speed, and built intent-matched regional landing pages.',
    technologies: ['Technical SEO', 'Schema.org JSON-LD', 'Search Console', 'Content Architecture'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#8B5CF6',
    image: technicalSeoImage,
    previewType: 'seo',
    screenshots: [
      { title: 'Search Visibility & Schema Audit', caption: 'Structured data and indexing health' },
      { title: 'Landing Page Conversion Flow', caption: 'Intent-matched copy with clear enquiry CTA' },
    ],
  },
  {
    id: 'work-7',
    slug: 'ai-document-workflow-automation',
    title: 'Automated Invoice & Lead Intake Pipeline',
    category: 'ai',
    categoryLabel: 'AI Tools & Solutions',
    isSample: true,
    shortDescription:
      'AI-assisted extraction pipeline turning PDF invoices and enquiry emails into validated CRM and ledger records.',
    problem:
      'Operations staff manually copied fields from dozens of vendor PDFs and enquiry emails daily, creating bottlenecks and data-entry mistakes.',
    approach:
      'Combined deterministic schema validation with AI document extraction and a quick human review queue for low-confidence fields.',
    solution:
      'Built an automated intake pipeline that extracts structured line items, flags anomalies, and syncs approved entries straight to internal systems.',
    technologies: ['Document AI', 'TypeScript', 'Workflow Automation', 'REST APIs'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#10B981',
    image: invoiceAutomationImage,
    previewType: 'automation',
    screenshots: [
      { title: 'Structured Extraction Queue', caption: 'Side-by-side source PDF and verified fields' },
      { title: 'Exception Review View', caption: 'Human-in-the-loop approval for edge cases' },
    ],
  },
  {
    id: 'work-8',
    slug: 'cloud-infrastructure-security-hardening',
    title: 'Web Application & Cloud Security Assessment',
    category: 'security',
    categoryLabel: 'Cyber Security Support',
    isSample: true,
    shortDescription:
      'Comprehensive vulnerability review, IAM permission hardening, verified backup routines, and incident playbook.',
    problem:
      'Rapid product launches left behind overly broad cloud permissions, unmonitored endpoints, and untested database recovery steps.',
    approach:
      'Conducted a non-disruptive baseline audit across application routes, IAM roles, DNS/TLS records, and backup storage.',
    solution:
      'Enforced least-privilege access and MFA, configured encrypted off-site backups with restore checks, and delivered an actionable incident playbook.',
    technologies: ['OWASP Assessment', 'Cloud IAM', 'Automated Backups', 'WAF & Monitoring'],
    results: [
      '[Replace with real result]',
      '[Replace with real result]',
    ],
    accentHex: '#F97316',
    image: cloudSecurityImage,
    previewType: 'security',
    screenshots: [
      { title: 'Risk Prioritization Matrix', caption: 'Actionable remediation roadmap by severity' },
      { title: 'Backup & Access Verification', caption: 'Automated integrity checks and audit trail' },
    ],
  },
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return WORKS.find((work) => work.slug === slug);
}
