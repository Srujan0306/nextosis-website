import type { ReactNode } from 'react';

/**
 * Phase-2 ready metadata for attaching 3D scenes, camera anchors,
 * or GSAP ScrollTrigger timelines without coupling them to content.
 */
export interface Phase2SceneHook {
  sceneId?: string;
  cameraAnchor?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
  isRoute?: boolean;
}

export interface HeroSlide {
  id: string;
  title: string;
  url: string;
  image: string;
  caption: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category:
    | 'Clinic'
    | 'Hospital'
    | 'Queue'
    | 'Secure'
    | 'Visitor'
    | 'Workforce'
    | 'Asset & Inventory'
    | 'AI'
    | 'Mobile';
  iconName: string;
  description: string;
  tags: string[];
  accentColor?: 'blue' | 'orange' | 'green';
  sceneHook?: Phase2SceneHook;
}

export interface FeatureCardItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface NumberedCardItem {
  number: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  products: string;
}

export interface SectionWrapperProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'soft';
  className?: string;
  headerAction?: ReactNode;
  /** Optional Phase-2 slot for mounting a Three.js / R3F canvas behind or beside content */
  sceneSlot?: ReactNode;
  sceneHook?: Phase2SceneHook;
  children: ReactNode;
}
