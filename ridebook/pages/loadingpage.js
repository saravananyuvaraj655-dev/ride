import {
  Box,
  Typography,
  CircularProgress,
  Paper,
  Button,
} from "@mui/material";

import axios from "axios";

import { useRouter } from "next/router";

import React, {
  useEffect,
  useState,
} from "react";

const RideLoading = () => {

  const router = useRouter();

  const [rideId, setRideId] =
    useState("");

  const [status, setStatus] =
    useState("loading");

  const [captain, setCaptain] =
    useState("");

  // 🔥 Get rideId properly
  useEffect(() => {

    if (router.isReady) {

      setRideId(router.query.rideId);

    }

  }, [router.isReady, router.query]);

  // 🔥 Debug
  console.log("Ride ID:", rideId);

  // 🔥 Check Ride Status
  useEffect(() => {

    if (!rideId) return;

    // 🔥 Timeout after 30 sec
    const timeout = setTimeout(() => {

      setStatus("failed");

    }, 30000);

    // 🔥 Poll every 3 sec
    const interval = setInterval(async () => {

      try {

        const res = await axios.get(
          `http://localhost:5001/checkride/${rideId}`
        );

        console.log(res.data);

        // 🔥 Driver accepted
        if (
          res.data.status === "approved"
        ) {

          clearInterval(interval);

          clearTimeout(timeout);

          setStatus("approved");

          setCaptain(
            res.data.captain
          );

        }

      } catch (err) {

        console.log(err);

      }

    }, 3000);

    return () => {

      clearInterval(interval);

      clearTimeout(timeout);

    };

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

        {/* 🔥 LOADING */}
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

            <Typography
              sx={{
                mt: 2,
                color: "gray",
              }}
            >
              Please wait while we
              connect your ride request.
            </Typography>

          </>
        )}

        {/* 🔥 APPROVED */}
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
                mt: 4,
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              Captain {captain}
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontSize: "18px",
              }}
            >
              accepted your ride.
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "gray",
              }}
            >
              He will arrive in few minutes.
            </Typography>

            <Button
              variant="contained"
              color="success"
              sx={{
                mt: 5,
                px: 5,
                py: 1.5,
                borderRadius: "12px",
              }}
            >
              Driver Assigned
            </Button>

          </>
        )}

        {/* 🔥 FAILED */}
        {status === "failed" && (

          <>

            <Typography
              variant="h4"
              fontWeight="bold"
              color="error"
            >
              ❌ Ride Request Failed
            </Typography>

            <Typography
              sx={{
                mt: 4,
                fontSize: "18px",
              }}
            >
              No drivers available to
              accept your ride.
            </Typography>

            <Button
              variant="contained"
              color="error"
              sx={{
                mt: 5,
                px: 5,
                py: 1.5,
                borderRadius: "12px",
              }}
              onClick={() =>
                router.push("/riderdash")
              }
            >
              Back to Dashboard
            </Button>

          </>
        )}

      </Paper>

    </Box>
  );
};

export default RideLoading;