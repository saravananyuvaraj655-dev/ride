import { useState, useEffect } from "react";
import axios from "axios";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const MapView = dynamic(() => import("./components/mapview"), {
  ssr: false,
});

// 🔥 Bottom Panel with Price
function BottomPanel({  bestRoute, vehicle,router}) {
  if (!bestRoute) return null;

  const distance = (bestRoute.distance / 1000).toFixed(2);
  const duration = Math.ceil(bestRoute.duration / 60);

  let rate = 8;

  if (vehicle === "auto") rate = 12;
  if (vehicle === "cab") rate = 18;

  const price = Math.round(distance * rate);

  const ridebook=async(e)=>{
  try {

    const res = await axios.post(
      "http://localhost:5001/ridebook",
      {
        distance,
        vehicle,
        price,
      }
    );

    alert(res.data.message);
    alert(res.data.rideId);
  router.push({
  pathname: "/loadingpage",
  query: {
    rideId: res.data.rideId
  },
});
  } catch (err) {

    console.log(err);

  }
};
   
  return (
    <div style={styles.container}>
      <h2>🚕 Ride Details</h2>

      <p><strong>Vehicle:</strong> {vehicle}</p>
      <p><strong>Distance:</strong> {distance} km</p>
      <p><strong>ETA:</strong> {duration} min</p>
      <p><strong>Price:</strong> ₹{price}</p>

      <button style={styles.button} onClick={ridebook}>Book {vehicle}</button>
    </div>
  );
}

export default function RiderDashboard() {
  const router = useRouter();

  const [routes, setRoutes] = useState([]);
  const [bestRoute, setBestRoute] = useState(null);

  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [vehicle, setVehicle] = useState("bike");

  // 🔥 Get router data
  useEffect(() => {
    if (!router.isReady) return;

    if (router.query.pickup && router.query.drop) {
      const p = JSON.parse(router.query.pickup);
      const d = JSON.parse(router.query.drop);

      setPickup(p);
      setDrop(d);
    }

    if (router.query.vehicle) {
      setVehicle(router.query.vehicle);
    }

  }, [router.isReady, router.query]);

  // 🔥 Fetch Route
  const fetchRoutes = async (p, d) => {
    try {
      const res = await axios.post("http://localhost:5001/api/route", {
        pickup: p,
        drop: d,
      });

      console.log("API RESPONSE:", res.data);

      setRoutes(res.data.allRoutes || []);
      setBestRoute(res.data.bestRoute || null);

    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    if (pickup && drop) {
      fetchRoutes(pickup, drop);
    }
  }, [pickup, drop]);

  return (
    <div style={{ position: "relative", height: "100vh", width: "100%" }}>

      {/* Map */}
      <MapView
        routes={routes}
        bestRoute={bestRoute}
        pickup={pickup || { lat: 11.0168, lng: 76.9558 }}
        drop={drop || { lat: 11.1271, lng: 78.6569 }}
      />

     <BottomPanel
  bestRoute={bestRoute}
  vehicle={vehicle}
  router={router}/>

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
    padding: "14px",
    background: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "15px",
    cursor: "pointer",
    fontSize: "16px",
  },
};