"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const restaurant_controller_1 = require("../controllers/restaurant.controller");
const router = (0, express_1.Router)();
// REMOVE the old dummy route
// router.get("/", (req, res) => {
//   res.send("Restaurants working!");
// });
// ADD the real route
router.get("/", restaurant_controller_1.listRestaurants);
exports.default = router;
