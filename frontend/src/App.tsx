import React from "react";
import { RestaurantList } from "./components/RestaurantList";

export const App: React.FC = () => {
  return (
    <div style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <h1>Discover Restaurants</h1>
      <RestaurantList />
    </div>
  );
};

export default App;
