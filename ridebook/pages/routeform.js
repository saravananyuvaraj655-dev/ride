import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  List,
  ListItem,
} from "@mui/material";
import { useState, useRef } from "react";
import { useRouter } from "next/router";
import { searchPlaces } from "../utils/searchPlaces";
const RouteForm = () => {
  const router = useRouter();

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

  // 🔥 Submit (FIXED)
  const handleSubmit = async () => {
  try {
    let finalPickup = pickupCoords;
    let finalDrop = dropCoords;

    console.log("Before Fix:", finalPickup, finalDrop);

    // 🔥 Always fetch fresh results (guaranteed)
    const pickupResults = await searchPlaces(pickup);
    const dropResults = await searchPlaces(drop);

    if (!finalPickup && pickupResults.length > 0) {
      finalPickup = pickupResults[0];
    }

    if (!finalDrop && dropResults.length > 0) {
      finalDrop = dropResults[0];
    }

    console.log("After Fix:", finalPickup, finalDrop);

    if (!finalPickup || !finalDrop) {
      alert("Location not found ❌");
      return;
    }

    router.push({
      pathname: "/RiderDashboard",
      query: {
        pickup: JSON.stringify(finalPickup),
        drop: JSON.stringify(finalDrop),
      },
    });

  } catch (err) {
    console.error("Submit error:", err);
    alert("Something went wrong ❌");
  }
};
  return (
    <Box sx={styles.container}>
      <Paper sx={styles.card}>
        <Typography variant="h5" align="center">
          🚕 Book Ride
        </Typography>

        {/* Pickup */}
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