import type { BilingualText } from './restaurant';

export type MenuTabId =
  | 'pizze'
  | 'pasta-mains'
  | 'antipasti'
  | 'dolci'
  | 'vino-spritz'
  | 'bar-drinks';

export interface MenuItem {
  id: string;
  name: BilingualText;
  description?: BilingualText;
  meta?: BilingualText;
  price: string;
  note?: BilingualText;
  imageSrc?: string;
}

export interface MenuCategory {
  id: string;
  title: BilingualText;
  subtitle?: BilingualText;
  items: MenuItem[];
}

export interface MenuTabConfig {
  id: MenuTabId;
  label: BilingualText;
  intro: BilingualText;
  categories: MenuCategory[];
  callout?: BilingualText;
}
