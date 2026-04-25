const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/route", async (req, res) => {
  try {
    const { pickup, drop } = req.body;

    // 1️⃣ Get routes from OSRM
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${drop.lng},${drop.lat}?alternatives=true&overview=full&geometries=geojson`;

    const osrmRes = await axios.get(osrmUrl);

    let routes = osrmRes.data.routes;

    if (!routes || routes.length === 0) {
      return res.status(400).json({ error: "No routes found" });
    }

    // 🔥 Filter valid routes
    routes = routes.filter(
      (r) => r.geometry && r.geometry.coordinates
    );

    let bestRoute = null;
    let bestScore = Infinity;

    const now = new Date();
    const time_of_day = now.getHours();
    const day_of_week = now.getDay();

    // 🔥 2️⃣ CALL AI ONLY ONCE (FIX)
    let traffic = 1; // default medium

    try {
      const aiRes = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          time_of_day,
          day_of_week,
          distance_km: routes[0].distance / 1000,
          weather: 0,
        },
        { timeout: 2000 } // prevents hanging
      );

      console.log("AI Response:", aiRes.data);

      traffic = aiRes.data.traffic_level;
    } catch (err) {
      console.log("AI failed → using default traffic");
    }

    // 🔥 3️⃣ Route scoring
    for (let route of routes) {
      const distance = route.distance / 1000;
      const duration = route.duration / 60;

      const score =
        distance * 0.4 +
        duration * 0.4 +
        traffic * 0.2;

      if (score < bestScore) {
        bestScore = score;
        bestRoute = route;
      }
    }

    // 4️⃣ Response
    res.json({
      message: "Routes fetched successfully",
      bestRoute,
      allRoutes: routes,
      traffic_level: traffic // optional (for UI)
    });

  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("🚕 Ride Booking Backend Running");
});


const cache = {};

app.get("/api/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query || query.length < 3) {
      return res.json([]); // 🔥 prevent bad calls
    }

    if (cache[query]) {
      return res.json(cache[query]);
    }

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: query,
          format: "json",
          limit: 5,
          countrycodes: "in",
        },
        headers: {
          "User-Agent": "ride-app",
        },
        timeout: 5000,
      }
    );

    const results = response.data.map((place) => ({
      name: place.display_name,
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lon),
    }));

    cache[query] = results;

    res.json(results);

  } catch (err) {
    console.error("Search API error:", err.message);
    res.json([]); // 🔥 never crash frontend
  }
});

app.get("/api/reverse", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "Missing lat/lng" });
    }

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          lat,
          lon: lng,
          format: "json",
        },
        headers: {
          "User-Agent": "ride-app",
        },
        timeout: 5000,
      }
    );

    const data = response.data;

    // 🔥 CLEAN ADDRESS (IMPORTANT)
    const addr = data.address;

    const cleanName =
      addr.road ||
      addr.suburb ||
      addr.village ||
      addr.town ||
      addr.city ||
      data.display_name;

    res.json({
      name: cleanName,
      fullAddress: data.display_name, // optional
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    });

  } catch (err) {
    console.error("Reverse error FULL:", err.response?.data || err.message);
    res.json({
      name: "Your Location",
      lat: req.query.lat,
      lng: req.query.lng,
    });
  }
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});