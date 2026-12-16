import cakeGalleryImage from '../../Images/Lapatisserie-cake-gallery.webp';
import orderCalendarImage from '../../Images/Lapatisserie-custom-order-calendar.webp';
import adminDashboardImage from '../../Images/Lapatisserie-admin-dashboard.webp';
import servicesBrochureImage from '../../Images/Aruvixa-services-brochure.webp';
import companiesBrainImage from '../../Images/CompaniesBrain-AI-workspace.webp';

export type GalleryCategory = 'all' | 'projects' | 'services';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  /** Optional imported image; without one, the gallery renders a styled placeholder. */
  imagePath?: string;
  aspect: 'landscape' | 'portrait' | 'square';
  accentHex: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'lapatisserie-admin-dashboard',
    title: 'La Patisserie Order Dashboard',
    category: 'projects',
    categoryLabel: 'Projects',
    caption: 'Order overview with customer and payment details redacted.',
    imagePath: adminDashboardImage,
    aspect: 'landscape',
    accentHex: '#EC4899',
  },
  {
    id: 'lapatisserie-custom-order-calendar',
    title: 'Custom Cake Order Calendar',
    category: 'projects',
    categoryLabel: 'Projects',
    caption: 'A calendar for pickup and on-site cake setup orders.',
    imagePath: orderCalendarImage,
    aspect: 'landscape',
    accentHex: '#EC4899',
  },
  {
    id: 'lapatisserie-cake-gallery',
    title: 'Custom Cake Gallery',
    category: 'projects',
    categoryLabel: 'Projects',
    caption: 'Cake examples with personalized inscriptions obscured for customer privacy.',
    imagePath: cakeGalleryImage,
    aspect: 'landscape',
    accentHex: '#EC4899',
  },
  {
    id: 'aruvixa-services-brochure',
    title: 'Aruvixa Services Brochure',
    category: 'services',
    categoryLabel: 'Digital Marketing',
    caption: 'An overview of our software, digital marketing, AI, and cybersecurity services.',
    imagePath: servicesBrochureImage,
    aspect: 'portrait',
    accentHex: '#3B82F6',
  },
  {
    id: 'companies-brain-ai-workspace',
    title: 'Companies Brain AI Workspace',
    category: 'services',
    categoryLabel: 'AI Solutions',
    caption: 'An AI knowledge workspace with document-grounded answers and cited sources.',
    imagePath: companiesBrainImage,
    aspect: 'landscape',
    accentHex: '#8B5CF6',
  },
];
