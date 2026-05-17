import {
  Box,
  Typography,
  CircularProgress,
  Paper,
} from "@mui/material";

import axios from "axios";

import { useRouter } from "next/router";

import React, {
  useEffect,
  useState,
} from "react";

const RideLoading = () => {
  const router = useRouter();
  const { rideId } = router.query;
  const [status, setStatus] =  useState("loading");
  const [captain, setCaptain] =  useState("");
  // 🔥 Check ride repeatedly
  useEffect(() => {
    if (!rideId) return;
    // 🔥 Timeout after 30 sec
    const timeout = setTimeout(() => {
      setStatus("failed");
    }, 30000);
    // 🔥 Polling every 3 sec
    const interval = setInterval(async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/checkride/${rideId}`
        );
        if ( res.data.status === "approved") {
          clearInterval(interval);
          clearTimeout(timeout);
          setStatus("approved");
          setCaptain(res.data.captain);}
      } catch (err) {
        console.log(err);}
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);};
  }, [rideId]);

  return (

    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, #f5f7fa, #c3cfe2)",
      }}
    >

      <Paper
        elevation={10}
        sx={{
          width: "450px",
          p: 5,
          borderRadius: "25px",
          textAlign: "center",
        }}
      >

        {/* LOADING */}
        {status === "loading" && (

          <>

            <CircularProgress
              size={80}
            />

            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{ mt: 4 }}
            >
              Finding Nearby Drivers...
            </Typography>

            <Typography sx={{ mt: 2 }}>
              Please wait while we connect
              your ride request.
            </Typography>

          </>
        )}

        {/* APPROVED */}
        {status === "approved" && (

          <>

            <Typography
              variant="h4"
              fontWeight="bold"
              color="success.main"
            >
              🚖 Ride Accepted
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontSize: "22px",
              }}
            >
              Captain {captain}
            </Typography>

            <Typography sx={{ mt: 2 }}>

              accepted your ride.

              <br /><br />

              He will arrive in few minutes.

            </Typography>

          </>
        )}

        {/* FAILED */}
        {status === "failed" && (

          <>

            <Typography
              variant="h4"
              color="error"
              fontWeight="bold"
            >
              ❌ Ride Request Failed
            </Typography>

            <Typography sx={{ mt: 3 }}>

              No drivers available to
              accept your ride.

            </Typography>

          </>
        )}

      </Paper>

    </Box>
  );
};

export default RideLoading;