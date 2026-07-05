export interface CollectionItem {
  id: string;
  category: 'women' | 'men' | 'kids';
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  mainImage: string;
  detailImage: string;
  embroideryDetails: string;
  fittings: string;
}

export interface RunwayModel {
  id: string;
  name: string;
  collection: string;
  attire: string;
  image: string;
  fabric: string;
  craftsmanship: string;
}

export interface ShowroomHotspot {
  id: string;
  title: string;
  description: string;
  coordinates: { x: number; y: number }; // Deprecated, but keeping for reference
  yaw: number;
  pitch: number;
  category: string;
  image: string;
  details: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'women' | 'men' | 'kids' | 'family';
  image: string;
  size: 'small' | 'medium' | 'large';
  tag: string;
}

export interface Testimonial {
  id: string;
  coupleName: string;
  location: string;
  quote: string;
  image: string;
  clothingWear: string;
  event: string;
}

export interface WhyChooseUsCard {
  id: string;
  title: string;
  description: string;
  accent: string;
}
