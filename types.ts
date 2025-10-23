export type Plan = 'FREE' | 'PRO' | 'VIP';

export interface User {
  name: string;
  plan: Plan;
  status: 'Active' | 'Expired';
  expirationDate: string;
}

export interface MarketChartData {
    prices: [number, number][];
}
  
export interface SimplePriceData {
    [coinId: string]: {
      usd: number;
    };
}
