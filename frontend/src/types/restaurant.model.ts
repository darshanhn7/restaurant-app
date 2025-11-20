export interface Restaurant {
  _id?: string;
  name: string;
  cuisine: string[];
  rating: number;
  delivery_time: number;
  price_for_two: number;
  image?: string;
}