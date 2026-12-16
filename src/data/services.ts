import softwareImage from '../../Images/Business Operations & CRM Portal.png';
import marketingImage from '../../Images/Digital-Marketing-Development.png';
import marketingAnalyticsImage from '../../Images/Digital-Marketing-Analytics.png';
import aiImage from '../../Images/AI-Solutions.png';
import securityImage from '../../Images/Cyber-Security.png';

export type ServiceCategoryId =
  | 'software'
  | 'marketing'
  | 'ai'
  | 'security';

export interface ServiceItem {
  id: ServiceCategoryId;
  slug: string;
  legacySlugs?: string[];
  title: string;
  shortTitle: string;
  accentHex: string;
  accentName: 'blue' | 'purple' | 'green' | 'orange';
  image?: string;
  secondaryImage?: string;
  summary: string;
  heroDescription: string;
  offerings: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'software',
    slug: 'software-development',
    title: 'Software Development',
    shortTitle: 'Software',
    accentHex: '#3B82F6',
    accentName: 'blue',
    image: softwareImage,
    summary:
      'Custom web platforms, mobile apps, ERP/CRM systems, and resilient APIs engineered around how your business operates.',
    heroDescription:
      'We design and engineer reliable software tailored to your workflows—from internal operations platforms to customer-facing web and mobile products.',
    offerings: [
      'Custom Web & Mobile Applications',
      'Business Management Systems (ERP/CRM)',
      'E-commerce & Online Platforms',
      'UI/UX Design & Prototyping',
      'System Integration & API Development',
      'Maintenance & Ongoing Support',
    ],
    benefits: [
      {
        title: 'Engineered Around Your Workflows',
        description:
          'Rather than forcing your team into rigid off-the-shelf software, we tailor roles, approvals, and reporting around real daily operations.',
      },
      {
        title: 'Clean, Maintainable Codebases',
        description:
          'TypeScript, modular cloud-ready APIs, and clear documentation so your platform stays fast and adaptable as your team scales.',
      },
      {
        title: 'Long-Term Technical Continuity',
        description:
          'Structured post-launch support, performance monitoring, and iterative feature delivery without friction.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Architecture & Scope',
        detail: 'Map user roles, data schemas, third-party integrations, and milestone deliverables.',
      },
      {
        step: '02',
        title: 'Interface Prototyping',
        detail: 'Validate screen flows and information hierarchy before writing production code.',
      },
      {
        step: '03',
        title: 'Iterative Engineering',
        detail: 'Ship tested builds in predictable milestones with clear review checkpoints.',
      },
      {
        step: '04',
        title: 'Rollout & Continuity',
        detail: 'Production deployment, team onboarding, monitoring, and ongoing maintenance.',
      },
    ],
    faqs: [
      {
        question: 'Can you integrate custom software with our existing billing or ERP tools?',
        answer:
          'Yes. We build REST and webhook integrations to connect accounting software, payment gateways, CRMs, and internal spreadsheets cleanly.',
      },
      {
        question: 'Do we retain full ownership of the codebase?',
        answer:
          'Yes. Upon project completion, full source code repository ownership and deployment control belong to your business.',
      },
    ],
  },
  {
    id: 'marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    accentHex: '#8B5CF6',
    accentName: 'purple',
    image: marketingImage,
    secondaryImage: marketingAnalyticsImage,
    summary:
      'Technical SEO, structured content systems, paid acquisition, and transparent reporting built to drive qualified enquiries.',
    heroDescription:
      'We build measurable inbound growth channels across search engines, social platforms, and targeted advertising—focused on qualified leads rather than vanity impressions.',
    offerings: [
      'Social Media Management',
      'Content Creation (Posts, Reels, Videos)',
      'Search Engine Optimization (SEO)',
      'Paid Advertising (Google & Social Ads)',
      'Branding & Creative Design',
      'Performance Tracking & Monthly Reports',
    ],
    benefits: [
      {
        title: 'Conversion-Focused Strategy',
        description:
          'Campaigns are structured around high-intent search terms, landing page clarity, and tracked enquiry funnels.',
      },
      {
        title: 'Cohesive Visual System',
        description:
          'Consistent typography, short-form video, and creative direction that elevate how buyers perceive your brand.',
      },
      {
        title: 'Clear Monthly Attribution',
        description:
          'Readable monthly reports linking traffic, ad spend, lead quality, and next-step priorities.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Market & SEO Audit',
        detail: 'Analyze search visibility, competitor positioning, and conversion bottlenecks.',
      },
      {
        step: '02',
        title: 'Content & Creative System',
        detail: 'Build editorial calendars, visual templates, short-form reels, and ad variants.',
      },
      {
        step: '03',
        title: 'Targeted Distribution',
        detail: 'Publish consistently and optimize Google and social campaigns around lead quality.',
      },
      {
        step: '04',
        title: 'Attribution & Iteration',
        detail: 'Review conversion metrics monthly and shift budget toward top-performing channels.',
      },
    ],
    faqs: [
      {
        question: 'How soon does SEO begin showing traction?',
        answer:
          'Technical fixes and local search optimization often show early movement within 4–8 weeks, while competitive organic rankings compound over 3–6 months.',
      },
      {
        question: 'Do you handle creative design alongside campaign management?',
        answer:
          'Yes. We handle copywriting, creative design, conversion tracking setup, and ongoing campaign optimization as one integrated team.',
      },
    ],
  },
  {
    id: 'ai',
    slug: 'ai-solutions',
    legacySlugs: ['ai-tools-solutions'],
    title: 'AI Tools & Solutions',
    shortTitle: 'AI Solutions',
    accentHex: '#10B981',
    accentName: 'green',
    image: aiImage,
    summary:
      'Knowledge-grounded AI assistants, automated document pipelines, predictive analytics, and reliable system integrations.',
    heroDescription:
      'We turn modern AI into practical operational tools—eliminating repetitive manual work while keeping accuracy, human review, and data governance intact.',
    offerings: [
      'Custom AI Tools Development',
      'AI Chatbots & Virtual Assistants',
      'Process Automation with AI',
      'Data Analysis & Predictive Models',
      'Computer Vision (Image/Video AI)',
      'AI Integration with Existing Systems',
    ],
    benefits: [
      {
        title: 'Grounded in Business Reality',
        description:
          'Focused on measurable time savings: support triage, PDF/invoice extraction, internal knowledge search, and automated summaries.',
      },
      {
        title: 'Integrated With Existing Tools',
        description:
          'Connects directly to your website, CRM, helpdesk, or document workflows without disrupting daily operations.',
      },
      {
        title: 'Human-in-the-Loop Guardrails',
        description:
          'Structured validation, confidence thresholds, and clean human escalation so teams remain in control.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Bottleneck Discovery',
        detail: 'Identify repetitive manual workflows with clear operational return on automation.',
      },
      {
        step: '02',
        title: 'Focused Prototype',
        detail: 'Test extraction accuracy, latency, and edge cases using real workflow examples.',
      },
      {
        step: '03',
        title: 'System Integration',
        detail: 'Deploy into your live web app, support channel, or internal operations stack.',
      },
      {
        step: '04',
        title: 'Monitoring & Tuning',
        detail: 'Track output quality, cost efficiency, and user adoption continuously.',
      },
    ],
    faqs: [
      {
        question: 'How do you prevent AI assistants from giving inaccurate answers?',
        answer:
          'We constrain assistants to your approved knowledge base and configure clear fallback handoffs to your team whenever confidence is low.',
      },
      {
        question: 'Can AI automation connect to WhatsApp or our existing CRM?',
        answer:
          'Yes. We design clean API and webhook bridges so AI workflows read and write safely to your existing business systems.',
      },
    ],
  },
  {
    id: 'security',
    slug: 'cyber-security',
    legacySlugs: ['cyber-security-support'],
    title: 'Cyber Security Support',
    shortTitle: 'Cyber Security',
    accentHex: '#F97316',
    accentName: 'orange',
    image: securityImage,
    summary:
      'Proactive risk assessments, infrastructure monitoring, verified backup resilience, and rapid incident support.',
    heroDescription:
      'Enterprise-grade security discipline scaled for growing businesses—identifying vulnerabilities early, hardening cloud access, and protecting business continuity.',
    offerings: [
      'Security Assessment & Risk Analysis',
      'Network & System Monitoring',
      'Data Protection & Backup Solutions',
      'Threat Detection & Incident Support',
      'Security Best Practices & Guidance',
      'Ongoing Support & Compliance Assistance',
    ],
    benefits: [
      {
        title: 'Prioritized Risk Clarity',
        description:
          'Plain-English vulnerability assessments ranked by business impact instead of overwhelming raw logs.',
      },
      {
        title: 'Verified Recovery Readiness',
        description:
          'Encrypted, isolated backup strategies with tested restore drills so downtime never becomes permanent loss.',
      },
      {
        title: 'Practical Team Standards',
        description:
          'Clear identity, MFA, device, and vendor-access policies your team can actually follow every day.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Baseline Audit',
        detail: 'Review web applications, cloud permissions, domains, and endpoint hygiene.',
      },
      {
        step: '02',
        title: 'Hardening & Controls',
        detail: 'Enforce least-privilege access, MFA, TLS, and resilient off-site backups.',
      },
      {
        step: '03',
        title: 'Continuous Monitoring',
        detail: 'Configure automated anomaly alerts and dependency vulnerability checks.',
      },
      {
        step: '04',
        title: 'Ongoing Support',
        detail: 'Periodic security reviews, incident response readiness, and compliance guidance.',
      },
    ],
    faqs: [
      {
        question: 'Can you audit a website or cloud environment built by another team?',
        answer:
          'Yes. We run non-disruptive security assessments and collaborate with your hosting or engineering team to close gaps.',
      },
      {
        question: 'Why do growing SMEs need proactive cyber security?',
        answer:
          'Automated phishing, credential stuffing, and misconfigured cloud permissions frequently target growing businesses before formal defenses are in place.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find(
    (service) => service.slug === slug || service.legacySlugs?.includes(slug)
  );
}
