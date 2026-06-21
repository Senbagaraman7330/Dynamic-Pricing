export interface Product {
  id: string;
  name: string;
  category: string;
  myPrice: number;
  recommendedPrice: number;
  status: 'stable' | 'competitive' | 'low';
}

export interface MarketAlert {
  id: string;
  productName: string;
  shopName: string;
  location: string;
  oldPrice: number;
  newPrice: number;
  timestamp: string;
  isApplied: boolean;
}

export interface Shop {
  id: string;
  name: string;
  owner: string;
  location: string;
}
