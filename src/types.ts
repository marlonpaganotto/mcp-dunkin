export interface Product {
  id: number;
  name: string;
  price: number | string;   
  image: string;
  description: string;
  category?: string;
  unit?: string;
  priceFinal?: number | string;   
  discountPercent?: number;   
  active?: boolean;
}
