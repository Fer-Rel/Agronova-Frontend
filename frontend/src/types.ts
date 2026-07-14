export interface CropCollection {
  id: string;
  producerId: string;
  name: string;
  startDate: string;
  endDate?: string;
  status: 'Recién Sembrado' | 'En Crecimiento' | 'Listo para Cosecha' | 'Agotado';
  category: string;
  avatarImage: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  imageUrl: string;
  category: 'Fruta' | 'Verdura' | 'Tubérculo' | 'Grano' | 'Hierba' | 'Lácteo' | 'Otros';
  producerId: string;
  producerName: string;
  producerLocation: string;
  likes: number;
  likedByUser?: boolean;
  available: boolean;
  negotiable?: boolean;
  statusText?: string; 
  stock: number;
  tags?: string[];
  collectionId?: string;
  growthStage: 'Recién Sembrado' | 'En Crecimiento' | 'Listo para Cosecha' | 'Agotado';
  progressComment: string;
  date: string;
  isEdited?: boolean;
}

export interface Producer {
  id: string;
  farmName: string;
  producerName: string;
  avatarUrl: string;
  bannerUrl: string;
  rating: number;
  reviewsCount: number;
  description: string;
  location: string;
  showPhone: boolean;
  phone: string;
  isVerified: boolean;
  memberSince: string;
}

export interface VerificationRequest {
  id: string;
  producerName: string;
  farmName: string;
  location: string;
  avatarUrl: string;
  documentationStatus: 'Completa' | 'Pendiente' | 'Rechazada';
}

export interface AppState {
  currentView: 'feed' | 'public_profile' | 'private_profile' | 'admin' | 'login';
  selectedProducerId: string;
  searchQuery: string;
  selectedCategory: string;
  userRole: 'guest' | 'producer' | 'admin';
  likedProducts: string[]; // list of product IDs
  producers: Producer[];
  products: Product[];
  verificationRequests: VerificationRequest[];
  cartCount: number;
}

