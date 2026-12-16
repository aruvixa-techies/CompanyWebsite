/**
 * Home page editable content.
 * Non-developers can update stats, highlights, process steps, and FAQs here.
 */

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  note: string;
}

/**
 * Editable placeholder stats displayed in the Home page strip.
 * Update numbers and labels below to match your real company milestones.
 */
export const HOME_STATS: StatItem[] = [
  {
    value: 25,
    suffix: '+',
    label: 'Projects & Prototypes Built',
    note: 'Editable metric',
  },
  {
    value: 4,
    suffix: '',
    label: 'Integrated Tech Practices',
    note: 'Software, Marketing, AI, Security',
  },
  {
    value: 99,
    suffix: '%',
    label: 'Target Uptime & Reliability',
    note: 'Editable metric',
  },
  {
    value: 24,
    suffix: 'h',
    label: 'Average Enquiry Response',
    note: 'Direct engineering & strategy contact',
  },
];

export const WHY_ARUVIXA = [
  {
    number: '01',
    title: 'Customized Solutions',
    description:
      'Every business operates differently. We architect software, campaigns, and AI tools around your actual workflows instead of forcing one-size-fits-all templates.',
  },
  {
    number: '02',
    title: 'End-to-End Support',
    description:
      'From initial discovery and interface design through deployment, security hardening, and growth marketing, one accountable team handles the entire lifecycle.',
  },
  {
    number: '03',
    title: 'Modern Technology',
    description:
      'We build on fast, proven stacks—TypeScript, cloud-native APIs, practical AI automation, and modern security practices—so your systems remain maintainable for years.',
  },
  {
    number: '04',
    title: 'Your Growth Partner',
    description:
      'We measure success by business outcomes: time saved for your team, higher lead conversion, stronger search presence, and dependable infrastructure.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We listen closely to your business goals, operational bottlenecks, and target audience to define a clear, practical scope.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We craft clean user interfaces, technical architectures, or campaign roadmaps so you can review and approve every detail early.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Our engineers and specialists execute in focused milestones—shipping tested code, AI workflows, or marketing assets on schedule.',
  },
  {
    step: '04',
    title: 'Support',
    description:
      'After launch, we stay by your side with monitoring, security updates, performance reporting, and continuous improvements.',
  },
];

export const HOME_FAQS = [
  {
    question: 'What types of businesses does Aruvixa Tech Solutions work with?',
    answer:
      'We partner with startups, SMEs, retail & D2C brands, healthcare clinics, educational institutions, and service businesses across India and globally looking to modernize operations or scale digital reach.',
  },
  {
    question: 'Can we engage Aruvixa for a single service like Software or Digital Marketing?',
    answer:
      'Yes. You can start with a focused engagement—such as a custom web app, an SEO overhaul, an AI support bot, or a security audit—and expand into other capabilities whenever needed.',
  },
  {
    question: 'How does the Free 30-Minute Consultation work?',
    answer:
      'You share your goals or challenges via our contact form or WhatsApp. Within 24 hours we schedule a focused 30-minute call to discuss feasibility, rough timelines, and practical next steps with zero obligation.',
  },
  {
    question: 'How do you handle project timelines and pricing?',
    answer:
      'After our discovery call, we provide a transparent proposal breaking down deliverables, milestones, and fixed or retainer pricing so there are no surprise costs.',
  },
  {
    question: 'Do you provide ongoing maintenance and cyber security support after launch?',
    answer:
      'Yes. Every software project can include an ongoing support and security maintenance plan covering backups, dependency updates, uptime monitoring, and feature enhancements.',
  },
  {
    question: 'How can AI tools actually help a small or medium business today?',
    answer:
      'Practical AI delivers immediate value in customer support triage, automated document/invoice data entry, internal knowledge assistants, and personalized lead follow-up—saving teams hours every week.',
  },
];
