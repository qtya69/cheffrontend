export interface Chef {
  id: number;
  name: string;
  cuisine: string;
  daily_rate: number;
}

export interface Booking {
  uid: number;
  chefId: number;
  startDate: string;
  endDate: string;
  dailyRate: number;
  baseFee: number;
}