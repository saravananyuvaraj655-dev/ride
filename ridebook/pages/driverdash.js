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
  Card,
  CardContent,
  Drawer,
} from "@mui/material";

import Footer from "./components/Footer";
import { useRouter } from "next/router";

const DriverDash = () => {
  const [driver, setdriver] = useState(null);
  const [driver2, setdriver2] =useState(null);
  const [ride, setride] =useState([]);
  const [weather, setWeather] = useState(null);
  const [open, setOpen] = useState(false);
  const router=useRouter();
  // 🔥 Drawer
  const toggleDrawer =
    (newOpen) => () => {
      setOpen(newOpen);
    };
  // 🔥 Drawer Content
  const DrawerList = (
    <Box
      sx={{
        width: 260,
        p: 3,
      }}
      role="presentation"
    >

      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
      >🚖 Driver Menu</Typography>

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 4 }}
      onClick={()=>router.push("/driverdash")}>
        home
      </Button>

   <Button
        fullWidth
        variant="contained"
        sx={{ mt: 4 }}
        onClick={()=>router.push("/riderlist")}>  riderlist </Button>

      <Button
        fullWidth
        variant="contained"
        color="success"
        sx={{ mt: 2 }}
     onClick={()=>router.push("/ridehistory")}>
        history
      </Button>

      <Button
        fullWidth
        variant="contained"
        color="warning"
        sx={{ mt: 2 }}
      onClick={()=>router.push("/profile")}>
        Profile
      </Button>

      <Button
        fullWidth
        variant="contained"
        color="error"
        sx={{ mt: 2 }}
      onClick={()=>router.push("/")}>
        Logout
      </Button>

    </Box>
  );
  // 🔥 Get Driver Details
  useEffect(() => {
    const getLogin = async () => {
      try {
        const res =
          await axios.get("http://localhost:5001/getdetails");
        const res1 =await axios.get( "http://localhost:5001/getdriver");
        const res2 = await axios.get( "http://localhost:5001/getriderequest");
        setdriver(res.data);
        setdriver2(res1.data);
        console.log(res1.data);
        setride(res2.data);
      } catch (err) {
        console.error(err);
      }
    };

    getLogin();

  }, []);

  // 🔥 Accept Ride
  const accept = async (rid) => {

    try {

      const res =
        await axios.post(
          "http://localhost:5001/Acceptride",
          {
            rideId: rid,
          }
        );

    router.push({
  pathname: "/ongoingridepage",
  query: {
    rideId: rid,
  },

});

      setride((prev) =>
        prev.filter(
          (item) =>
            item.rideId !== rid
        )
      );

    } catch (err) {

      console.log(err);

    }
  };

  // 🔥 Reject Ride
  const rejectRide =
    async (rid) => {

      try {

        const res =
          await axios.post(
            "http://localhost:5001/rejectride",
            {
              rideId: rid,
            }
          );

        alert(res.data.message);

        setride((prev) =>
          prev.filter(
            (item) =>
              item.rideId !== rid
          )
        );

      } catch (err) {

        console.log(err);

      }
    };

  // 🔥 Weather API
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;

        try {

          const res =
            await axios.get(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            );

          setWeather(
            res.data.current_weather
          );

        } catch (err) {

          console.log(err);

        }
      },

      (err) => {

        console.log(err);

      },

      {
        enableHighAccuracy: true,
      }
    );

  }, []);

  return (

   <Box
  sx={{
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
  }}
>

  {/* 🎬 BACKGROUND VIDEO */}
  <video
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    style={{
      position: "fixed",
      width: "100%",
      height: "100%",
      objectFit: "cover",
      top: 0,
      left: 0,
      zIndex: -2,
    }}
  >
    <source
      src="/videos/ridenode-bg.mp4"
      type="video/mp4"
    />
  </video>

  {/* 🌑 DARK OVERLAY */}
  <Box
    sx={{
      position: "fixed",
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      background:
        "rgba(0,0,0,0.45)",
      zIndex: -1,
    }}
  />

      {/* 🔥 TOP BAR */}
      <Box
        sx={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          p: 3,
        }}
      >

        <Button
          variant="contained"
          onClick={toggleDrawer(true)}
        >
          Menu
        </Button>

        <Drawer
          open={open}
          onClose={toggleDrawer(false)}
        >
          {DrawerList}
        </Drawer>

      </Box>

      {/* 🔥 WELCOME */}
      <Typography
        sx={{
          fontSize: "35px",
          fontWeight: "bold",
          textAlign: "center",
          color:"white"
        }}
      >
        Welcome {driver?.name}
      </Typography>

      {/* 🔥 STATS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
          flexWrap: "wrap",
          mt: 5,
        }}
      >

        <Button
          variant="contained"
          sx={{
            width: "170px",
            height: "150px",
            borderRadius: "20px",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Total Ride
          <br /><br />
          {driver2?.ride}
        </Button>

        <Button
          variant="contained"
          color="error"
          sx={{
            width: "170px",
            height: "150px",
            borderRadius: "20px",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Earnings
          <br /><br />
          ₹ {driver2?.earnings}
        </Button>

        <Button
          variant="contained"
          color="success"
          sx={{
            width: "170px",
            height: "150px",
            borderRadius: "20px",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Requests
          <br /><br />
          {ride?.length || 0}
        </Button>

      </Box>

      {/* 🔥 WEATHER */}
      <Paper
        elevation={5}
        sx={{
          width: "400px",
          margin: "40px auto",
          padding: "25px",
          borderRadius: "20px",
         background: "rgba(255,255,255,0.12)",
backdropFilter: "blur(14px)",
border: "1px solid rgba(255,255,255,0.2)",
color: "white",
        }}
      >

        <Typography
          variant="h5"
          fontWeight="bold"
        >
          🌤 Live Weather
        </Typography>

        <Typography sx={{ mt: 2 }}>
          🌡 Temperature:
          {" "}
          {weather?.temperature} °C
        </Typography>

        <Typography>
          🌬 Wind Speed:
          {" "}
          {weather?.windspeed} km/h
        </Typography>

        <Typography>
          🧭 Wind Direction:
          {" "}
          {weather?.winddirection}°
        </Typography>

        <Typography>
          ⏰ Time:
          {" "}
          {weather?.time}
        </Typography>

      </Paper>

      {/* 🔥 RIDE REQUESTS */}
      <Box sx={{ mt: 6, px: 4 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mb: 4 }}
        >
          Today's Requests
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent:
              "center",
          }}
        >

          {ride?.map(
            (item, index) => (

              <Card
                key={index}
                elevation={6}
                sx={{
                  width: "360px",
                  borderRadius: "25px",
                  background:
                    "linear-gradient(to right, #ffffff, #f8fafc)",

                  transition: "0.3s",

                  "&:hover": {
                    transform:
                      "translateY(-8px)",

                    boxShadow:
                      "0px 10px 25px rgba(0,0,0,0.15)",
                  },
                }}
              >

                <CardContent>

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                  >
                    👤 {item.customId}
                  </Typography>

                  <Typography
                    sx={{ mt: 2 }}
                  >
                    Name:
                    <b>
                      {" "}
                      {item.name}
                    </b>
                  </Typography>

                  <Typography
                    sx={{ mt: 1 }}
                  >
                    Pickup:
                    <b>
                      {" "}
                      {item.pickup}
                    </b>
                  </Typography>

                  <Typography
                    sx={{ mt: 1 }}
                  >
                    Drop:
                    <b>
                      {" "}
                      {item.drop}
                    </b>
                  </Typography>

                  <Typography
                    sx={{ mt: 1 }}
                  >
                    Vehicle:
                    <b>
                      {" "}
                      {item.vehicle}
                    </b>
                  </Typography>

                  <Typography
                    sx={{ mt: 1 }}
                  >
                    Price:
                    <b>
                      {" "}
                      ₹ {item.price}
                    </b>
                  </Typography>

                  <Typography
                    sx={{ mt: 1 }}
                  >
                    Distance:
                    <b>
                      {" "}
                      {item.distance} km
                    </b>
                  </Typography>

                  {/* 🔥 BUTTONS */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      mt: 3,
                    }}
                  >

                    <Button
                      variant="contained"
                      color="success"
                      fullWidth
                      onClick={() =>
                        accept(
                          item.rideId
                        )
                      }
                      sx={{
                        borderRadius:
                          "12px",
                        fontWeight:
                          "bold",
                      }}
                    >
                      Accept
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      fullWidth
                      onClick={() =>
                        rejectRide(
                          item.rideId
                        )
                      }
                      sx={{
                        borderRadius:
                          "12px",
                        fontWeight:
                          "bold",
                      }}
                    >
                      Reject
                    </Button>

                  </Box>

                </CardContent>

              </Card>

            )
          )}

        </Box>

      </Box>

      {/* 🔥 FOOTER */}
      <Footer />

    </Box>
  );
};

export default DriverDash;