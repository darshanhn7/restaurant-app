import express from "express";
import cors from "cors";
import restaurantRoutes from "./routes/restaurant.routes";
import { connectDB } from "./utils/db";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/restaurants", restaurantRoutes);

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restaurant-app";

connectDB(MONGO).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error("DB connection error", err);
});
