import { Box,Button, TextField, Typography, Paper,List,ListItem,} from "@mui/material";
import { useState, useRef } from "react";
import { useRouter } from "next/router";
import { searchPlaces } from "../utils/searchPlaces";
import axios from "axios";
const RouteForm = () => {
 const router = useRouter();
const { vehicle } = router.query;

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [pickupList, setPickupList] = useState([]);
  const [dropList, setDropList] = useState([]);

  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
const pickupTimeout = useRef(null);
const dropTimeout = useRef(null);

const handlePickupChange = (value) => {
  setPickup(value);

  if (pickupTimeout.current) {
    clearTimeout(pickupTimeout.current);
  }
 pickupTimeout.current = setTimeout(async () => {
    if (value.length > 2) {
      const results = await searchPlaces(value);
      console.log("Pickup Results:", results);
      setPickupList(results);
    }
  }, 500); // 500ms delay
};

  const handleDropChange = (value) => {
  setDrop(value);
  setDropCoords(null); // reset old selection
  if (dropTimeout.current) {
    clearTimeout(dropTimeout.current);
  }
  dropTimeout.current = setTimeout(async () => {
    if (value.length > 2) {
      const results = await searchPlaces(value);
      console.log("Drop Results:", results);
      setDropList(results);
    }
  }, 500); // 500ms delay
};

  // 🔥 Select suggestion
  const selectPickup = (place) => {
    setPickup(place.name);
    setPickupCoords(place);
    setPickupList([]);
  };

  const selectDrop = (place) => {
    setDrop(place.name);
    setDropCoords(place);
    setDropList([]);
  };


 const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported ❌");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const accuracy = position.coords.accuracy;

      console.log("GPS:", lat, lng);
      console.log("Accuracy:", accuracy);
      if (accuracy > 1000) {
        alert("Low GPS accuracy ⚠️ Please turn on high accuracy location");
      }

      try {
        const res = await fetch(
          `https://ride-2.onrender.com/api/reverse?lat=${lat}&lng=${lng}`
        );

        if (!res.ok) {
          throw new Error("Reverse API failed");
        }

        const data = await res.json();

        console.log("Address:", data);

        // ✅ Set clean address
        setPickup(data.name || "Your Location");
        setPickupCoords({
          lat,
          lng,
          name: data.name || "Your Location",
        });

      } catch (err) {
        console.error("Reverse fetch error:", err);

        // fallback
        setPickup("Current Location");
        setPickupCoords({
          lat,
          lng,
          name: "Current Location",
        });
      }
    },

    (error) => {
      console.error("GPS Error:", error);

      switch (error.code) {
        case error.PERMISSION_DENIED:
          alert("Location permission denied ❌");
          break;
        case error.POSITION_UNAVAILABLE:
          alert("Location unavailable ❌");
          break;
        case error.TIMEOUT:
          alert("Location request timeout ❌");
          break;
        default:
          alert("Unknown GPS error ❌");
      }
    },

    {
      enableHighAccuracy: true,   // 🔥 critical
      timeout: 20000,            // increased time
      maximumAge: 0,             // no cache
    }
  );
};

  // 🔥 Submit (FIXED)
  const handleSubmit = async () => {
  let finalPickup = pickupCoords;
  let finalDrop = dropCoords;

  // 🔥 If GPS already selected → DO NOT search again
  if (!finalPickup && pickup !== "Current Location") {
    const results = await searchPlaces(pickup);
    if (results.length > 0) {
      finalPickup = results[0];
    }
  }

  if (!finalDrop) {
    const results = await searchPlaces(drop);
    if (results.length > 0) {
      finalDrop = results[0];
    }
  }

  if (!finalPickup || !finalDrop) {
    alert("Location not found ❌");
    return;
  }
 await axios.post(
  "https://ride-2.onrender.com/saveride",
  {

    pickup: finalPickup.name,

    drop: finalDrop.name,

    pickupLat: finalPickup.lat,

    pickupLng: finalPickup.lng,

    dropLat: finalDrop.lat,

    dropLng: finalDrop.lng,

    vehicle: vehicle,

  }
);

 router.push({
  pathname: "/airoute",
  query: {
    pickup: JSON.stringify(finalPickup),
    drop: JSON.stringify(finalDrop),
    vehicle: vehicle, // 🔥 pass vehicle type
  },
});
};
  return (
    <Box sx={styles.container}>
      <Paper sx={styles.card}>
       <>
  <Typography
    align="center"
    sx={{
      fontSize: "60px",
      mb: 1,
    }}
  >
    🚕
  </Typography>

  <Typography
    variant="h4"
    align="center"
    sx={{
      color: "#fff",
      fontWeight: "bold",
    }}
  >
    RideNode
  </Typography>

  <Typography
    align="center"
    sx={{
      color: "rgba(255,255,255,0.8)",
      mb: 3,
    }}
  >
    Smart AI Ride Booking Platform
  </Typography>

  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      mb: 3,
      color: "#fff",
      fontSize: "14px",
    }}
  >
    <Typography>⚡ Fast Booking</Typography>
    <Typography>🛡 Safe Ride</Typography>
    <Typography>🤖 AI Route</Typography>
  </Box>
</>
<Button
  fullWidth
  variant="contained"
  onClick={getCurrentLocation}
  sx={{
    mb: 2,
    py: 1.5,
    borderRadius: 3,
    fontWeight: "bold",
    background:
      "linear-gradient(90deg,#06b6d4,#2563eb)",
  }}
>
  📍 Use Current Location
</Button>
      
       <TextField
  fullWidth
  label="Start Location"
  value={pickup}
  onChange={(e) => handlePickupChange(e.target.value)}
  InputLabelProps={{
    style: { color: "#ffffff" },
  }}
  InputProps={{
    style: { color: "#ffffff" },
  }}
  sx={{
    mt: 2,
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.4)",
      },
      "&:hover fieldset": {
        borderColor: "#60a5fa",
      },
    },
  }}
/>
        <List>
          {pickupList.map((item, i) => (
            <ListItem
              key={i}
              onClick={() => selectPickup(item)}
              style={{ cursor: "pointer" }}
            >
              {item.name}
            </ListItem>
          ))}
        </List>

        {/* Drop */}
       <TextField
  fullWidth
  label="Destination"
  value={drop}
  onChange={(e) => handleDropChange(e.target.value)}
  InputLabelProps={{
    style: { color: "#ffffff" },
  }}
  InputProps={{
    style: { color: "#ffffff" },
  }}
  sx={{
    mt: 2,
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.4)",
      },
      "&:hover fieldset": {
        borderColor: "#60a5fa",
      },
    },
  }}
/>

        <List>
          {dropList.map((item, i) => (
            <ListItem
              key={i}
              onClick={() => selectDrop(item)}
              style={{ cursor: "pointer" }}
            >
              {item.name}
            </ListItem>
          ))}
        </List>
<Typography
  align="center"
  sx={{
    mt: 2,
    color: "#fff",
    fontWeight: "bold",
    fontSize: "18px",
  }}
>
  🚘 Selected Ride: {vehicle || "Bike"}
</Typography>
       <Button
  fullWidth
  variant="contained"
  sx={{
    mt: 3,
    py: 1.5,
    borderRadius: 3,
    fontWeight: "bold",
    fontSize: "16px",
    background:
      "linear-gradient(90deg,#2563eb,#3b82f6)",
  }}
  onClick={handleSubmit}
>
  Find Route
</Button>
      </Paper>
    </Box>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
    padding: "20px",
  },

  card: {
    padding: "30px",
    width: "500px",
    borderRadius: "25px",
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  },
};

export default RouteForm;