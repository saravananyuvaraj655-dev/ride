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

  // 🔥 States
  const [rideId, setRideId] =
    useState("");

  const [status, setStatus] =
    useState("loading");

  const [captain, setCaptain] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [vehicle, setVehicle] =
    useState("");

  const [pickup, setPickup] =
    useState("");

  const [drop, setDrop] =
    useState("");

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

  console.log("Ride ID:", rideId);

  // 🔥 Polling
  useEffect(() => {

    if (!rideId) return;

    // 🔥 Fail after 30 sec
    const timeout = setTimeout(() => {

      setStatus("failed");

    }, 30000);

    // 🔥 Check every 3 sec
    const interval = setInterval(
      async () => {

        try {

          const res =
            await axios.get(
              `http://localhost:5001/checkride/${rideId}`
            );

          console.log(res.data);

          // 🔥 Driver Accepted
          if (
            res.data.status ===
            "accepted"
          ) {
            clearInterval(
              interval
            );
            clearTimeout(
              timeout
            );
            setStatus(
              "approved"
            );
            setCaptain(res.data.captain);
            setPhone(res.data.phone );
            setVehicle(  res.data.vehicle);
            setPickup( res.data.pickup);
            setDrop(res.data.drop);
          }
        } catch (err) {

          console.log(err);

        }

      },

      3000
    );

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
              connect your ride
              request.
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
              🚖 Driver Assigned
            </Typography>

            <Paper
              elevation={5}
              sx={{
                mt: 4,
                p: 4,
                borderRadius: "20px",
                textAlign: "left",
                background:
                  "linear-gradient(to right, #ffffff, #f8fafc)",
              }}
            >

              <Typography
                sx={styles.text}
              >
                👨 Captain :
                <b>
                  {" "}
                  {captain}
                </b>
              </Typography>

              <Typography
                sx={styles.text}
              >
                📞 Phone :
                <b>
                  {" "}
                  {phone}
                </b>
              </Typography>

              <Typography
                sx={styles.text}
              >
                🚗 Vehicle :
                <b>
                  {" "}
                  {vehicle}
                </b>
              </Typography>

              <Typography
                sx={styles.text}
              >
                📍 Pickup :
                <b>
                  {" "}
                  {pickup}
                </b>
              </Typography>

              <Typography
                sx={styles.text}
              >
                🎯 Drop :
                <b>
                  {" "}
                  {drop}
                </b>
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  color: "green",
                  fontWeight: "bold",
                  textAlign:
                    "center",
                }}
              >
                Driver is arriving
                in few minutes...
              </Typography>

            </Paper>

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
              No drivers available
              to accept your ride.
            </Typography>

            <Button
              variant="contained"
              color="error"
              sx={{
                mt: 5,
                px: 5,
                py: 1.5,
                borderRadius:
                  "12px",
              }}
              onClick={() =>
                router.push(
                  "/riderdash"
                )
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

const styles = {

  text: {
    mt: 2,
    fontSize: "18px",
    fontWeight: 500,
  },

};

export default RideLoading;