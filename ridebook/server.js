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

    const routes = osrmRes.data.routes;

    let bestRoute = null;
    let bestScore = Infinity;

    // Current time
    const now = new Date();
    const time_of_day = now.getHours();
    const day_of_week = now.getDay();

    // 2️⃣ Loop through routes
    for (let route of routes) {
      const distance = route.distance / 1000; // km
      const duration = route.duration / 60; // minutes

      // 3️⃣ Call Flask AI API
      const aiRes = await axios.post("http://127.0.0.1:5000/predict", {
        time_of_day,
        day_of_week,
        distance_km: distance,
        weather: 0 // can improve later
      });

      const traffic = aiRes.data.traffic_level;

      // 4️⃣ Score calculation
      const score =
        distance * 0.4 +
        duration * 0.4 +
        traffic * 0.2;

      // 5️⃣ Select best route
      if (score < bestScore) {
        bestScore = score;
        bestRoute = route;
      }
    }

    // 6️⃣ Send response
    res.json({
      message: "Routes fetched successfully",
      bestRoute,
      allRoutes: routes
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});


// Test route
app.get("/", (req, res) => {
  res.send("🚕 Ride Booking Backend Running");
});


// Server start
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});