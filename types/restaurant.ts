export type Language = 'pt' | 'en' | 'it' | 'fr' | 'es' | 'de';

export interface BilingualText {
  en: string;
  pt: string;
  it?: string;
  fr?: string;
  es?: string;
  de?: string;
}

export interface OpeningHourRow {
  days: BilingualText;
  time: BilingualText;
  isClosed: boolean;
}

export interface RestaurantInfo {
  brandName: string;
  city: string;
  siteUrl: string;
  addressLine1: string;
  postalCity: string;
  neighborhood: string;
  landmark: BilingualText;
  phoneDisplay: string;
  phoneRaw: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  websiteUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  theForkUrl: string;
  theForkMenuUrl: string;
  theForkRating: string;
  theForkReviewCount: number;
  restaurantGuruUrl: string;
  googleRating: string;
  googleReviewCount: number;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  hours: readonly OpeningHourRow[];
}

export interface ReviewItem {
  id: string;
  author: string;
  badge: BilingualText;
  rating: number;
  quote: string;
  highlight: BilingualText;
  timeAgo: BilingualText;
}

export interface VenuePhoto {
  id: string;
  src: string;
  title: BilingualText;
  caption: BilingualText;
  alt: BilingualText;
}

export interface HighlightItem {
  id: string;
  category: BilingualText;
  title: BilingualText;
  description: BilingualText;
  price: string;
  imageSrc: string;
  objectPosition?: string;
  imageAlt: BilingualText;
}

export type LookbookCategory = 'space' | 'cuisine' | 'nights';

export interface LookbookPhoto {
  id: string;
  src: string;
  category: LookbookCategory;
  objectPosition?: string;
  title: BilingualText;
  caption: BilingualText;
  alt: BilingualText;
}

export type PressArticleGroup = 'featured' | 'guides' | 'status';
export type PressArticleKind = 'article' | 'video' | 'guide' | 'update';

export interface PressArticle {
  id: string;
  outlet: string;
  group: PressArticleGroup;
  kind: PressArticleKind;
  dateIso?: string;
  dateLabel: BilingualText;
  title: string;
  summary: BilingualText;
  url: string;
  imageSrc?: string;
  imageObjectPosition?: string;
}

export type SocialPlatform = 'instagram' | 'thefork' | 'guide';

export interface SocialReelItem {
  id: string;
  platform: SocialPlatform;
  handle: string;
  duration: string;
  title: BilingualText;
  tag: BilingualText;
  imageSrc: string;
  objectPosition?: string;
  url: string;
}
