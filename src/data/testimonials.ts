export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

/**
 * Editable testimonials file.
 * Kept empty until verified client quotes are added so no fabricated reviews appear.
 */
export const TESTIMONIALS: TestimonialItem[] = [];
