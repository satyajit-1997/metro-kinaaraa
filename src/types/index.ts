export interface Residence {
  id: string;
  type: string; // e.g. "2 BHK", "3 BHK", "3.5 BHK"
  price: string; // e.g. "₹96 Lakh*"
  priceNumber: number;
  sbuArea: string; // e.g. "1,479 - 1,487 Sq. Ft."
  carpetArea: string;
  builtUpArea: string;
  balconyArea: string;
  tagline: string;
  description: string;
  image: string;
  isoImage: string;
  flatNos: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  keyFeatures: string[];
  floorPlanDetails: {
    room: string;
    dimensions: string;
  }[];
}

export interface Amenity {
  id: string;
  name: string;
  category: 'indoor' | 'outdoor';
  iconName?: string;
  description: string;
  image?: string;
  isFeatured?: boolean;
}

export interface SeasonInfo {
  id: 'spring' | 'summer' | 'monsoon' | 'winter';
  name: string;
  headline: string;
  subquote: string;
  description: string;
  image: string;
  secondaryImage?: string;
  accentColor: string;
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'exterior' | 'podium' | 'amenities' | 'interiors' | 'plans';
  image: string;
  caption: string;
  aspectRatio?: string;
}

export interface LocationPoint {
  name: string;
  time: string;
  type: 'transport' | 'hospital' | 'education' | 'landmark' | 'commercial';
  distance?: string;
}

export interface EnquiryFormData {
  fullName: string;
  mobile: string;
  email: string;
  configuration: string;
  budget: string;
  message: string;
  honeypot?: string;
  preferredDate?: string;
  preferredTime?: string;
  source?: string;
}

export interface ProjectData {
  name: string;
  styledName: string;
  developer: string;
  developerSub: string;
  landArea: string;
  totalUnits: string;
  structure: string;
  possession: string;
  reraNo: string;
  reraNumber: string;
  channelPartner: string;
  agentReraNo: string;
  address: {
    site: string;
    registered: string;
    corporate: string;
  };
  contact: {
    phone: string;
    email: string;
    whatsappPhone: string;
  };
  salesContact: {
    phone: string;
    email: string;
    whatsappPhone: string;
  };
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
  residences: Residence[];
  seasons: SeasonInfo[];
  amenities: Amenity[];
  gallery: GalleryItem[];
  locationPoints: LocationPoint[];
  developerTimeline: {
    year: string;
    title: string;
    subtitle: string;
  }[];
}
