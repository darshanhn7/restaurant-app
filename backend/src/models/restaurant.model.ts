import { Schema, model, Document } from "mongoose";

export interface IRestaurant extends Document {
  name: string;
  cuisine: string[];
  rating: number;
  delivery_time: number; // minutes
  price_for_two: number;
  image?: string;
  city?: string;
}

const restaurantSchema = new Schema<IRestaurant>({
  name: { type: String, required: true },
  cuisine: { type: [String], default: [] },
  rating: { type: Number, default: 4.0 },
  delivery_time: { type: Number, default: 30 },
  price_for_two: { type: Number, default: 500 },
  image: { type: String },
  city: { type: String, default: "Unknown" }
});

export const Restaurant = model<IRestaurant>("Restaurant", restaurantSchema);