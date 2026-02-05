/**
 * Admin Dashboard Slide Types
 */

export type SlideType = 'marketing' | 'insurance' | 'emergency' | 'info';

export interface AdminDashboardSlide {
  /** Unique identifier for the slide */
  id: string;

  /** Slide title */
  title: string;

  /** Slide description/content */
  description: string;

  /** Type of slide for styling and categorization */
  type: SlideType;

  /** Schedule start date (e.g., "Feb 1, 2026") */
  startDate: string;

  /** Schedule end date (e.g., "Feb 28, 2026") */
  endDate: string;

  /** Whether the slide is active/visible */
  isActive: boolean;

  /** Optional CTA button text */
  ctaText?: string;

  /** Optional CTA button link */
  ctaLink?: string;

  /** Optional background image URL */
  image?: string;
}

/**
 * Carousel component props
 */
export interface CarouselProps {
  slides: AdminDashboardSlide[];
  onEdit?: (slideId: string) => void;
  onToggle?: (slideId: string, active: boolean) => void;
  onAdd?: () => void;
  onDelete?: (slideId: string) => void;
  autoPlayInterval?: number; // milliseconds
}

/**
 * Slide type configuration
 */
export interface SlideTypeConfig {
  label: string;
  bgColor: string;
  badgeBg: string;
  textColor: string;
}
