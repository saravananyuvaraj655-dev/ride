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

    const res=await axios.post(
  "https://ride-2.onrender.com/ridebook",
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
    <h2
      style={{
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      🚕 RideNode AI Route
    </h2>

    <div style={styles.row}>
      <div style={styles.card}>
        <h4>Vehicle</h4>
        <p>{vehicle}</p>
      </div>

      <div style={styles.card}>
        <h4>Distance</h4>
        <p>{distance} km</p>
      </div>
    </div>

    <div style={styles.row}>
      <div style={styles.card}>
        <h4>ETA</h4>
        <p>{duration} min</p>
      </div>

      <div style={styles.card}>
        <h4>Fare</h4>
        <p>₹{price}</p>
      </div>
    </div>

    <div
      style={{
        marginTop: "15px",
        padding: "10px",
        borderRadius: "10px",
        background:
          "rgba(34,197,94,0.15)",
        textAlign: "center",
      }}
    >
      AI selected the fastest route for your trip
    </div>

    <button
      style={styles.button}
      onClick={ridebook}
    >
      Book {vehicle} • ₹{price}
    </button>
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
      const res = await axios.post("https://ride-2.onrender.com/api/route", {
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
    bottom: 20,
    left: "50%",
    transform: "translateX(-50%)",
    width: "95%",
    maxWidth: "700px",
    background: "rgba(15,23,42,0.9)",
    backdropFilter: "blur(20px)",
    padding: "25px",
    borderRadius: "25px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
    zIndex: 1000,
  },

  button: {
    width: "100%",
    padding: "16px",
    background:
      "linear-gradient(90deg,#2563eb,#3b82f6)",
    color: "white",
    border: "none",
    borderRadius: "14px",
    marginTop: "20px",
    cursor: "pointer",
    fontSize: "17px",
    fontWeight: "bold",
    transition: "0.3s",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    marginBottom: "10px",
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    padding: "12px",
    borderRadius: "12px",
    textAlign: "center",
    flex: 1,
    margin: "5px",
  },
};