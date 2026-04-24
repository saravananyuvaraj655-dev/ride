import { useState, useEffect } from "react";
import axios from "axios";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const MapView = dynamic(() => import("./components/mapview"), {
  ssr: false,
});

// Bottom Panel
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
  const router = useRouter();

  const [routes, setRoutes] = useState([]);
  const [bestRoute, setBestRoute] = useState(null);

  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);

  // ✅ FIX: wait for router to be ready
  useEffect(() => {
    if (!router.isReady) return;

    if (router.query.pickup && router.query.drop) {
      const p = JSON.parse(router.query.pickup);
      const d = JSON.parse(router.query.drop);

      setPickup(p);
      setDrop(d);
    }
  }, [router.isReady, router.query]);

  const fetchRoutes = async (p, d) => {
    try {
      const res = await axios.post("http://localhost:5001/api/route", {
        pickup: p,
        drop: d,
      });

      console.log("API RESPONSE:", res.data); // 🔥 DEBUG

      setRoutes(res.data.allRoutes || []);
      setBestRoute(res.data.bestRoute || null);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  // ✅ FIX: call only when pickup & drop exist
  useEffect(() => {
    if (pickup && drop) {
      fetchRoutes(pickup, drop);
    }
  }, [pickup, drop]);

  return (
    <div style={{ position: "relative", height: "100vh", width: "100%" }}>
      {/* Always render map */}
      <MapView
        routes={routes}
        bestRoute={bestRoute}
        pickup={pickup || { lat: 11.0168, lng: 76.9558 }}
        drop={drop || { lat: 11.1271, lng: 78.6569 }}
      />

      <BottomPanel bestRoute={bestRoute} />
    </div>
  );
}

const styles = {
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    background: "white",
    padding: "20px",
    boxShadow: "0 -2px 10px rgba(0,0,0,0.2)",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px",
    zIndex: 1000,
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer",
  },
};