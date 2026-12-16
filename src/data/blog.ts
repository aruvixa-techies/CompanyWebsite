export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  accentHex: string;
}

/**
 * Editable Insights / Blog articles for SEO and thought leadership.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'when-indian-smes-should-invest-in-custom-software',
    title: 'When Growing Businesses Outgrow Spreadsheets: A Practical Guide to Custom Software',
    category: 'Software Development',
    publishedAt: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Signs your team is losing hours to disconnected sheets and how a tailored CRM or ERP pays for itself in operational clarity.',
    accentHex: '#1664F5',
    sections: [
      {
        heading: 'Recognizing Operational Friction Early',
        body: 'Spreadsheets work well in the first year of a business, but once multiple departments copy data between billing, inventory, and sales trackers, errors multiply quietly.',
      },
      {
        heading: 'Start With the Highest-Value Workflow',
        body: 'You do not need to rebuild every internal tool overnight. Automating lead intake, quotations, and GST-compliant invoicing often delivers the fastest measurable relief.',
      },
    ],
  },
  {
    id: 'post-2',
    slug: 'practical-ai-automation-without-the-hype',
    title: 'Practical AI Automation for Businesses: 4 Workflows You Can Automate Today',
    category: 'AI Tools & Solutions',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Move past generic chatbots—explore document extraction, grounded customer triage, and automated reporting that save real hours.',
    accentHex: '#10B981',
    sections: [
      {
        heading: 'Focus on Repetitive High-Volume Tasks',
        body: 'The best AI investments target routine bottlenecks such as sorting customer enquiries, summarizing support tickets, or parsing vendor PDFs into structured records.',
      },
      {
        heading: 'Keep Human Review Where It Matters',
        body: 'Reliable AI tools highlight confidence levels and route edge cases to your team so speed never comes at the expense of customer trust.',
      },
    ],
  },
  {
    id: 'post-3',
    slug: 'essential-cyber-security-checklist-for-growing-teams',
    title: 'Essential Cyber Security Hygiene for Growing Digital Businesses',
    category: 'Cyber Security Support',
    publishedAt: 'October 2026',
    readTime: '4 min read',
    excerpt:
      'Five practical security steps—from MFA and least-privilege access to tested backups—that prevent costly downtime.',
    accentHex: '#F97316',
    sections: [
      {
        heading: 'Protect Identities and Cloud Permissions First',
        body: 'Most security incidents begin with reused passwords or overly broad admin access. Enforcing multi-factor authentication and role-based permissions closes the widest gap.',
      },
      {
        heading: 'Backups Only Count If You Test Restores',
        body: 'Automated daily backups stored separately from production servers ensure your team can recover quickly from accidental deletion or ransomware.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
