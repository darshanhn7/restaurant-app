"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listRestaurants = void 0;
const restaurant_model_1 = require("../models/restaurant.model");
const listRestaurants = async (req, res) => {
    try {
        const { q = "", // search query
        cuisine, minRating, maxPrice, sort = "relevance", page = "1", limit = "10" } = req.query;
        const pageNum = Math.max(1, parseInt(page));
        const perPage = Math.min(50, parseInt(limit));
        const filter = {};
        if (q) {
            filter.name = { $regex: q, $options: "i" };
        }
        if (cuisine) {
            // comma separated
            const cuisines = cuisine.split(",");
            filter.cuisine = { $in: cuisines };
        }
        if (minRating)
            filter.rating = { ...(filter.rating || {}), $gte: parseFloat(minRating) };
        if (maxPrice)
            filter.price_for_two = { ...(filter.price_for_two || {}), $lte: parseInt(maxPrice) };
        let sortObj = {};
        if (sort === "rating")
            sortObj = { rating: -1 };
        else if (sort === "time")
            sortObj = { delivery_time: 1 };
        else
            sortObj = {}; // relevance fallback
        const total = await restaurant_model_1.Restaurant.countDocuments(filter);
        const docs = await restaurant_model_1.Restaurant.find(filter)
            .sort(sortObj)
            .skip((pageNum - 1) * perPage)
            .limit(perPage)
            .lean();
        res.json({ data: docs, total, page: pageNum, perPage });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};
exports.listRestaurants = listRestaurants;
