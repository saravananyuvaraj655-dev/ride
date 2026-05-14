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

 let timeout;
const handlePickupChange = (value) => {
  setPickup(value);
  clearTimeout(timeout);
  timeout = setTimeout(async () => {
    if (value.length > 2) {
      const results = await searchPlaces(value);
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
          `http://localhost:5001/api/reverse?lat=${lat}&lng=${lng}`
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

  await axios.post(
  "http://localhost:5001/saveride",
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
        <Typography variant="h5" align="center">
           Book Ride
        </Typography>
<Button
  fullWidth
  variant="outlined"
  onClick={getCurrentLocation}
  sx={{ mb: 2 }}
>
   Use Current Location
</Button>
      
        <TextField
          fullWidth
          label="Start Location"
          value={pickup}
          onChange={(e) => handlePickupChange(e.target.value)}
          sx={{ mt: 2 }}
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
          sx={{ mt: 2 }}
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
<Typography variant="body1" align="center" sx={{ mt: 1 }}>
 Selected Ride: {vehicle || "bike"}
</Typography>
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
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
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    padding: 4,
    width: 400,
  },
};

export default RouteForm;