import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Box,
  Typography,
  Paper,
  Button,
} from "@mui/material";

import { useRouter }
from "next/router";
import { SendToMobile } from "@mui/icons-material";

const OngoingRidePage = () => {

  const router = useRouter();
const[phone,setPhone]=useState("");
  const [ride, setRide] =
    useState(null);
const [name, setName] =useState("");
  const [rideId, setRideId] = useState("");
  // 🔥 Get rideId
  useEffect(() => {

    if (router.isReady) {

      setRideId(
        router.query.rideId
      );

    }

  }, [
    router.isReady,
    router.query,
  ]);

  // 🔥 Fetch Ride
  useEffect(() => {
    if (!rideId) return;
    const getRide =async () => {
        try {
          const res =
            await axios.get(
              `https://ride-2.onrender.com/getongoingride/${rideId}`);
          console.log(res.data);
         setRide(res.data.ride);
setName(res.data.riderName);
setPhone(res.data.phone);
        } catch (err) {
          console.log(err);
        }
      };
    getRide();

  }, [rideId]);

  // 🔥 Complete Ride
  const completeRide = async () => {
      try {
        console.log(rideId);
        const res = await axios.post("https://ride-2.onrender.com/completeride",{rideId});
        alert(res.data.message);
        router.push(
          "/driverdash"
        );
      } catch (err) {
        console.log(err);
      }
    };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "#f8fafc",
        display: "flex",
        justifyContent:
          "center",
        alignItems: "center",
      }}
    >

      <Paper
        elevation={8}
        sx={{
          width: "500px",
          p: 5,
          borderRadius: "25px",
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
        >
          Ongoing Ride
        </Typography>

        <Typography
          sx={styles.text}
        >
           Rider ID :
          <b>
            {" "}
            {ride?.riderId}
          </b>
        </Typography>
 <Typography
          sx={styles.text}
        > RiderName : <b> {" "}{name} </b>
        </Typography>
        <Typography
          sx={styles.text}>Pickup :<b>{" "}  {ride?.pickup}</b></Typography>
        <Typography  sx={styles.text}>  Drop :<b>{" "}{ride?.drop}</b></Typography>
        <Typography sx={styles.text}> Rider Phone :<b> {" "}   {phone}</b> </Typography>

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{
            mt: 5,
            py: 1.5,
            borderRadius: "14px",
            fontWeight: "bold",
          }}
          onClick={  completeRide}
        >
          Complete Ride
        </Button>

      </Paper>

    </Box>
  );
};

const styles = {

  text: {
    mt: 3,
    fontSize: "18px",
  },

};

export default OngoingRidePage;