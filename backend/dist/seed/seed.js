"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../utils/db");
const restaurant_model_1 = require("../models/restaurant.model");
const MONGO = process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/restaurant-app";
const sample = [
    {
        name: "CraveStreet",
        cuisine: ["Indian", "Chinese"],
        rating: 4.2,
        delivery_time: 30,
        price_for_two: 400,
        image: "https://images.unsplash.com/photo-1555993539-1732cdd6a4f3"
    },
    {
        name: "Pasta Palace",
        cuisine: ["Italian"],
        rating: 4.5,
        delivery_time: 40,
        price_for_two: 700,
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
    },
    {
        name: "Sushi Go",
        cuisine: ["Japanese"],
        rating: 4.6,
        delivery_time: 50,
        price_for_two: 1200,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754"
    },
    // ------------ More restaurants below (Total = 30) ------------
    {
        name: "Fusion Feast",
        cuisine: ["Indian", "Italian"],
        rating: 4.3,
        delivery_time: 35,
        price_for_two: 550,
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2"
    },
    {
        name: "Dragon Flame",
        cuisine: ["Chinese"],
        rating: 4.1,
        delivery_time: 32,
        price_for_two: 450,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
    },
    {
        name: "Bombay Biryani House",
        cuisine: ["Indian"],
        rating: 4.7,
        delivery_time: 28,
        price_for_two: 350,
        image: "https://images.unsplash.com/photo-1604908177522-f9e9b2351c51"
    },
    {
        name: "Ramen Republic",
        cuisine: ["Japanese"],
        rating: 4.4,
        delivery_time: 45,
        price_for_two: 800,
        image: "https://images.unsplash.com/photo-1604909053081-441d3ef0a1ec"
    },
    {
        name: "Napoli Nights",
        cuisine: ["Italian"],
        rating: 4.8,
        delivery_time: 38,
        price_for_two: 950,
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be3b"
    },
    {
        name: "Street Bowl",
        cuisine: ["Indian"],
        rating: 4.0,
        delivery_time: 22,
        price_for_two: 200,
        image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0"
    },
    {
        name: "Asian Aroma",
        cuisine: ["Chinese", "Japanese"],
        rating: 4.2,
        delivery_time: 42,
        price_for_two: 700,
        image: "https://images.unsplash.com/photo-1611095578938-54c1e3f43d42"
    },
    {
        name: "Italiano Express",
        cuisine: ["Italian"],
        rating: 4.6,
        delivery_time: 30,
        price_for_two: 650,
        image: "https://images.unsplash.com/photo-1528238646472-6a57574eaa09"
    },
    {
        name: "Curry Culture",
        cuisine: ["Indian"],
        rating: 4.5,
        delivery_time: 25,
        price_for_two: 300,
        image: "https://images.unsplash.com/photo-1604909053283-b54e07a7eec4"
    },
    {
        name: "Tokyo Table",
        cuisine: ["Japanese"],
        rating: 4.7,
        delivery_time: 48,
        price_for_two: 1100,
        image: "https://images.unsplash.com/photo-1553621042-7ea3e8c73029"
    },
    {
        name: "Chopstick House",
        cuisine: ["Chinese"],
        rating: 4.3,
        delivery_time: 33,
        price_for_two: 480,
        image: "https://images.unsplash.com/photo-1625938143872-9612ad20f4d1"
    },
    {
        name: "Urban Tadka",
        cuisine: ["Indian"],
        rating: 4.4,
        delivery_time: 27,
        price_for_two: 350,
        image: "https://images.unsplash.com/photo-1604909054311-93dffa50e139"
    },
    {
        name: "Bella Italia",
        cuisine: ["Italian"],
        rating: 4.3,
        delivery_time: 36,
        price_for_two: 780,
        image: "https://images.unsplash.com/photo-1588315029754-2dd0890b1a54"
    },
    {
        name: "Sakura Dine",
        cuisine: ["Japanese"],
        rating: 4.6,
        delivery_time: 49,
        price_for_two: 1250,
        image: "https://images.unsplash.com/photo-1543357480-c60d78e76352"
    },
    {
        name: "Spice Route",
        cuisine: ["Indian"],
        rating: 4.0,
        delivery_time: 24,
        price_for_two: 250,
        image: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9"
    },
    {
        name: "Golden Wok",
        cuisine: ["Chinese"],
        rating: 4.2,
        delivery_time: 31,
        price_for_two: 420,
        image: "https://images.unsplash.com/photo-1546069901-5eb3a44f7f76"
    },
    {
        name: "Miso Magic",
        cuisine: ["Japanese"],
        rating: 4.5,
        delivery_time: 44,
        price_for_two: 980,
        image: "https://images.unsplash.com/photo-1606851090412-39048fa20436"
    },
    {
        name: "Olive & Oregano",
        cuisine: ["Italian"],
        rating: 4.7,
        delivery_time: 34,
        price_for_two: 890,
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f"
    },
    {
        name: "Royal Thali",
        cuisine: ["Indian"],
        rating: 4.3,
        delivery_time: 20,
        price_for_two: 230,
        image: "https://images.unsplash.com/photo-1543357481-f216b9bb6c3d"
    },
    {
        name: "Kimchi Kingdom",
        cuisine: ["Japanese"],
        rating: 4.2,
        delivery_time: 52,
        price_for_two: 1150,
        image: "https://images.unsplash.com/photo-1604909054762-c249ddb3f7e9"
    },
    {
        name: "Dragon Delight",
        cuisine: ["Chinese"],
        rating: 4.1,
        delivery_time: 38,
        price_for_two: 500,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    },
    {
        name: "Masala Box",
        cuisine: ["Indian"],
        rating: 4.6,
        delivery_time: 23,
        price_for_two: 320,
        image: "https://images.unsplash.com/photo-1626808642875-0aa545482dfb"
    }
];
(async function seed() {
    console.log("🔥 Seeding started...");
    await (0, db_1.connectDB)(MONGO);
    try {
        await restaurant_model_1.Restaurant.deleteMany({});
        await restaurant_model_1.Restaurant.insertMany(sample);
        console.log("✅ Seeding completed!");
        console.log("📌 Total restaurants inserted:", sample.length);
    }
    catch (err) {
        console.error("❌ Seeding failed:", err);
    }
    finally {
        process.exit(0);
    }
})();
