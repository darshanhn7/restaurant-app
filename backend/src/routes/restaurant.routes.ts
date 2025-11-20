import { Router } from "express";
import { listRestaurants } from "../controllers/restaurant.controller";

const router = Router();

// REMOVE the old dummy route
// router.get("/", (req, res) => {
//   res.send("Restaurants working!");
// });

// ADD the real route
router.get("/", listRestaurants);

export default router;