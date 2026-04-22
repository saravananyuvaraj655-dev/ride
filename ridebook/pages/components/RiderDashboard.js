import { useState, useEffect } from "react";
import axios from "axios";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./mapview"), {
  ssr: false,
});

// Bottom Panel Component (inside same file for now)
function BottomPanel({ bestRoute }) {
  if (!bestRoute) return null;

  const distance = (bestRoute.distance / 1000).toFixed(2);
  const duration = Math.ceil(bestRoute.duration / 60);

  return (
    <div style={styles.container}>
      <h3>⭐ AI Recommended Route</h3>

      <p>Distance: {distance} km</p>
      <p>ETA: {duration} min</p>

      <button style={styles.button}>Book Ride</button>
    </div>
  );
}

export default function RiderDashboard() {
  const [routes, setRoutes] = useState([]);
  const [bestRoute, setBestRoute] = useState(null);

  // Example coordinates
  const pickup = { lat: 11.0168, lng: 76.9558 };
  const drop = { lat: 11.1271, lng: 78.6569 };

  const fetchRoutes = async () => {
    try {
      const res = await axios.post("http://localhost:5001/api/route", {
        pickup,
        drop
      });

      setRoutes(res.data.allRoutes);
      setBestRoute(res.data.bestRoute);
    } catch (err) {
      console.error("Error fetching routes:", err);
    }
  };

  // 🔥 Auto load routes on page load
  useEffect(() => {
    fetchRoutes();
  }, []);

  return (
    <div style={{ position: "relative" }}>
      {/* Map */}
      <MapView
        routes={routes}
        bestRoute={bestRoute}
        pickup={pickup}
        drop={drop}
      />

      {/* Bottom Panel */}
      <BottomPanel bestRoute={bestRoute} />
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    background: "white",
    padding: "20px",
    boxShadow: "0 -2px 10px rgba(0,0,0,0.2)",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer"
  }
};