import React from "react";
import type { Restaurant } from "../types/restaurant.model";

export const RestaurantCard: React.FC<{ r: Restaurant }> = ({ r }) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <div style={{ fontWeight: 700 }}>{r.name}</div>
      <div style={{ fontSize: 12 }}>{r.cuisine.join(", ")}</div>
      <div style={{ marginTop: 8 }}>⭐ {r.rating} • {r.delivery_time} mins • ₹{r.price_for_two} for two</div>
    </div>
  );
};
