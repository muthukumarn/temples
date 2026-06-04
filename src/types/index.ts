export interface Temple {
  id: string;
  name: string;
  location: string;
  description: string;
  significance: string;
  imageUrl: string;

  // Enrichment (optional — add as known)
  deity?: string;
  period?: string;
  builtBy?: string;
  architecture?: string;
  festivals?: string;
  openHours?: string;
  coordinates?: { lat: number; lng: number };
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  description: string;
  templeIds: string[];
  category: 'divya-desam' | 'navagraha' | 'shivalayam';
}
