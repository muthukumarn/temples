export interface Temple {
  id: string;
  name: string;
  location: string;
  description: string;
  significance: string;
  imageUrl: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  description: string;
  templeIds: string[];
  category: 'divya-desam' | 'navagraha' | 'shivalayam';
}
