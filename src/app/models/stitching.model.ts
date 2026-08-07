export interface StitchingService {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  category: 'mens' | 'womens' | 'both';
  features: string[];
}
