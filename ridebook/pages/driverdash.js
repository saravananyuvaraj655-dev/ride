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
  Grid,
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
          await axios.get("https://ride-2.onrender.com/getdetails");
        const res1 =await axios.get( "https://ride-2.onrender.com/getdriver");
        const res2 = await axios.get( "https://ride-2.onrender.com/getriderequest");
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
          "https://ride-2.onrender.com/Acceptride",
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
            "https://ride-2.onrender.com/rejectride",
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
"linear-gradient(rgba(0,0,0,0.85),rgba(0,0,0,0.75))",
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
     <Box textAlign="center" sx={{ mt: 2 }}>
  <Typography
    variant="h2"
    fontWeight="bold"
    sx={{
      color: "#fff",
      textShadow:
        "0px 4px 20px rgba(0,0,0,0.9)",
    }}
  >
    RideNova Driver Hub
  </Typography>
  
<Paper
  sx={{
    width: "300px",
    margin: "20px auto",
    p: 3,
    borderRadius: 4,
    background:
      "rgba(255,255,255,0.15)",
    backdropFilter: "blur(20px)",
    color: "white",
    textAlign: "center",
  }}
>
  <Typography
    variant="h5"
    fontWeight="bold"
  >
    🏆 Gold Driver
  </Typography>

  <Typography sx={{ mt: 1 }}>
    Excellent Performance Rating
  </Typography>
</Paper>

  <Typography
    variant="h5"
    sx={{
      mt: 2,
      color: "#60a5fa",
      fontWeight: "bold",
    }}
  >
    Welcome Back, {driver?.name}
  </Typography>
</Box>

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
          boxShadow:
"0 10px 30px rgba(0,0,0,0.4)",
        background:
"rgba(255,255,255,0.15)",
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
  variant="h4"
  sx={{
    mb: 4,
    fontWeight: 800,
    color: "#ffffff",
    textShadow:
      "0px 4px 20px rgba(0,0,0,0.9)",
    letterSpacing: "1px",
  }}
>
   Today's Ride Requests
</Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            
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
"rgba(255,255,255,0.15)",
backdropFilter:
"blur(20px)",
color: "white",
border:
"1px solid rgba(255,255,255,0.15)",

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
<Grid
  container
  spacing={3}
  sx={{ mt: 6 }}
>
  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        textAlign: "center",
        background:
          "rgba(255,255,255,0.15)",
        color: "white",
      }}
    >
      ⭐ Rating
      <Typography variant="h4">
        4.9
      </Typography>
    </Paper>
  </Grid>

  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        textAlign: "center",
        background:
          "rgba(255,255,255,0.15)",
        color: "white",
      }}
    >
       Completed Trips
      <Typography variant="h4">
        {driver2?.ride}
      </Typography>
    </Paper>
  </Grid>

  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        textAlign: "center",
        background:
          "rgba(255,255,255,0.15)",
        color: "white",
      }}
    >
      💰 Earnings
      <Typography variant="h4">
        ₹{driver2?.earnings}
      </Typography>
    </Paper>
  </Grid>
</Grid>
      {/* 🔥 FOOTER */}
      <Footer />

    </Box>
  );
};

export default DriverDash;