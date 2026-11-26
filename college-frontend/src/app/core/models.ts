export type ServiceCategory = 'SPORT' | 'ACADEMIQUE' | 'VIE_SCOLAIRE' | 'INFRASTRUCTURE';

export interface ServiceOffer {
  id: number;
  title: string;
  description: string;
  category: ServiceCategory;
  imageUrl: string;
}

export interface SchoolEvent {
  id: number;
  title: string;
  description: string;
  eventDate: string;
  location: string;
}

export interface SchoolInfo {
  name: string;
  slogan: string;
  description: string;
  address: string;
  email: string;
  phone: string;
  openingHours: string;
}

export interface ContactRequest {
  nom: string;
  prenom: string;
  email: string;
  objet: string;
}

export interface ContactResponse {
  id: number;
  status: string;
  info: string;
}

export const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  SPORT: 'Sport',
  ACADEMIQUE: 'Académique',
  VIE_SCOLAIRE: 'Vie scolaire',
  INFRASTRUCTURE: 'Infrastructure',
};

export const CATEGORY_ICON: Record<ServiceCategory, string> = {
  SPORT: 'bi-trophy-fill',
  ACADEMIQUE: 'bi-mortarboard-fill',
  VIE_SCOLAIRE: 'bi-people-fill',
  INFRASTRUCTURE: 'bi-buildings-fill',
};
