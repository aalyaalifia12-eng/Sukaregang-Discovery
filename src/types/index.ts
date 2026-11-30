export type ProductCategory = 
  | 'Jaket Kulit Pria' 
  | 'Sepatu Pria' 
  | 'Sepatu Wanita';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  storeName: string;
  shopeeUrl: string;
  imageId: string;
  imageUrl: string;
  description: string;
  materialInfo: string;
  isFeatured?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string; // Nomor WhatsApp
  role: 'admin' | 'member';
  avatarUrl: string;
  joinDate: string;
}

export interface TourGuide {
  id: string;
  name: string;
  gender: 'Laki-laki (Cowok)';
  phone: string;
  waNumber: string; // clean digits for wa.me
  specialty: string;
  rating: string;
  experience: string;
  avatarUrl: string;
  description: string;
}

export interface TourDestination {
  id: string;
  name: string;
  category: 'Pabrik Kulit' | 'Pusat Belanja' | 'Showroom Mitra';
  googleMapsUrl: string;
  address: string;
  description: string;
  coordinates: [number, number];
  imageUrl: string;
}

export interface VideoContent {
  id: string;
  title: string;
  category: 'Sejarah Garut' | 'Pembuatan Sepatu' | 'Bahan Dasar & Pabrik' | 'Wisata Belanja';
  youtubeId: string;
  embedUrl: string;
  originalUrl: string;
  duration: string;
  description: string;
  thumbnailUrl: string;
}

export interface ExplorationLocation {
  id: string;
  name: string;
  category: 'Sentra Industri' | 'Landmark' | 'Edukasi' | 'Toko Mitra' | 'Pabrik Kulit' | 'Pusat Belanja';
  coordinates: [number, number];
  address: string;
  description: string;
  imageUrl: string;
  visitorTip: string;
  googleMapsUrl?: string;
}

export interface LeatherMaterial {
  id: string;
  name: string;
  slug: string;
  origin: string;
  textureDescription: string;
  characteristics: string[];
  pros: string[];
  cons: string[];
  commonUses: string[];
  careTips: string[];
  genuineComparison: string;
  imageUrl: string;
  comparison: {
    texture: string;
    flexibility: string;
    thickness: string;
    durability: string;
    maintenance: string;
  };
}

export interface ProductionStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  keyTools: string[];
  artisanInsight: string;
  imageUrl: string;
}

export interface HistoryMilestone {
  era: string;
  yearRange: string;
  title: string;
  narrative: string;
  keyHighlights: string[];
  imageUrl: string;
}
