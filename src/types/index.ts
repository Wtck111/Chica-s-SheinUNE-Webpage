export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  stock: string;
  sold: number;
  isNew?: boolean;
}

export interface Admin {
  username: string;
  password: string;
}

export type Category = 'Todas' | 'Vestidos' | 'Blusas' | 'Pantalones' | 'Sacos' | 'Camisas' | 'Faldas' | 'Accesorios';

export interface SalesData {
  totalSales: number;
  totalRevenue: number;
  itemsSold: number;
  availableItems: number;
}
