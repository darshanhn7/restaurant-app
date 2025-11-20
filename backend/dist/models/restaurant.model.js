"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Restaurant = void 0;
const mongoose_1 = require("mongoose");
const restaurantSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    cuisine: { type: [String], default: [] },
    rating: { type: Number, default: 4.0 },
    delivery_time: { type: Number, default: 30 },
    price_for_two: { type: Number, default: 500 },
    image: { type: String },
    city: { type: String, default: "Unknown" }
});
exports.Restaurant = (0, mongoose_1.model)("Restaurant", restaurantSchema);
