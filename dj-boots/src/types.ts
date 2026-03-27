export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'Firm Ground' | 'Soft Ground' | 'Artificial Grass' | 'Indoor' | 'Turf';
  image: string;
  description: string;
  isNew?: boolean;
  isSale?: boolean;
  salePrice?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}
