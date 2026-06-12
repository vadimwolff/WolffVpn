export interface Location {
  id: string;
  country: string;
  city: string;
  flag: string;
  ping: number;
  load: number; // 0-100
  isPremium?: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}
