import {
  Typography,
  Box,
  Button,
  Paper,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu.js";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import Footer from "./components/Footer";

const RiderDash = () => {

  const [user, setUser] = useState(null);

  const [offers, setOffers] = useState([]);

  const [weather, setWeather] = useState(null);

  const [recommendation, setRecommendation] = useState("");

  const router = useRouter();
const [open, setOpen] = useState(false);

const toggleDrawer = (newOpen) => () => {
  setOpen(newOpen);
};

const DrawerList = (
  <Box
    sx={{ width: 250 }}
    role="presentation"
    onClick={toggleDrawer(false)}
  >

    <Typography
      variant="h5"
      fontWeight="bold"
      sx={{
        textAlign: "center",
        mt: 3,
        mb: 3,
      }}
    >  RideGo</Typography>
    <List>
      <ListItem disablePadding>
        <ListItemButton>
          <ListItemText primary="Home" />
        </ListItemButton>
      </ListItem>

      <ListItem disablePadding>
             <ListItemButton
               onClick={() =>
                 router.push("/about")}
             >
               <ListItemText
                 primary="About"
               />
             </ListItemButton>
           </ListItem>
           <ListItem disablePadding>
             <ListItemButton
               onClick={() =>
                 router.push("/riderprofile")}
             >
               <ListItemText
                 primary="profile"
               />
             </ListItemButton>
           </ListItem>
      <ListItem disablePadding>
     
             <ListItemButton
               onClick={() =>
                 router.push("/") }>
               <ListItemText
                 primary="logout"
               />
             </ListItemButton>
           </ListItem>
    </List>

  </Box>
);
  // 🔥 USER DETAILS
  useEffect(() => {

    const getLogin = async () => {

      try {

        const res = await axios.get(
          "https://ride-2.onrender.com/getdetails"
        );

        setUser(res.data);

      } catch (err) {

        console.log(err);

      }
    };

    getLogin();

  }, []);

  // 🌤 WEATHER
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {

          const res = await axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
          );

          setWeather(res.data.current_weather);

        } catch (err) {

          console.log(err);

        }
      }
    );

  }, []);

  // 🤖 AI RECOMMENDATION
  useEffect(() => {

    if (!weather) return;

    const temp = weather.temperature;
    const wind = weather.windspeed;

    if (wind > 25) {

      setRecommendation(
        "🚗 Cab Recommended due to strong wind conditions"
      );

    } else if (temp > 35) {

      setRecommendation(
        "🛺 Auto Recommended because of hot weather"
      );

    } else {

      setRecommendation(
        "🏍 Bike Recommended for fast and economical travel"
      );

    }

  }, [weather]);

  // 🎉 OFFERS
  useEffect(() => {

    const getOffers = async () => {

      try {

        const res = await axios.get(
          "https://ride-2.onrender.com/getoffers"
        );

        setOffers(res.data);

      } catch (err) {

        console.log(err);

      }
    };

    getOffers();

  }, []);

  // 🚗 VEHICLE
  const selectVehicle = (type) => {

    router.push({
      pathname: "/routeform",
      query: {
        vehicle: type,
      },
    });
  };

  // 🚕 DRIVER REQUEST
  const requestform = () => {

    router.push("/driverrequest");

  };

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
    inset: 0,
    background:
      "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.65))",
    zIndex: -1,
  }}
/>

  {/* MAIN CONTENT */}
  <Box
    sx={{
      p: 4,
      color: "white",
    }}
  >
<Box
  sx={{
    display: "flex",
    alignItems: "center",
  }}
>

  <IconButton
    onClick={toggleDrawer(true)}
    sx={{
      position: "fixed",
      top: 20,
      left: 20,
      zIndex: 2000,
      background: "white",
      boxShadow: 3,
    }}
  >
    <MenuIcon />
  </IconButton>

  <Drawer
    open={open}
    onClose={toggleDrawer(false)}
  >
    {DrawerList}
  </Drawer>

</Box>
      {/* HEADER */}
      <Box sx={{ textAlign: "center", mb: 6 }}>

       <Typography
  variant="h2"
  fontWeight="bold"
  sx={{
    color: "#fff",
    textShadow:
      "0px 4px 20px rgba(0,0,0,0.8)",
  }}
>
  Welcome Back 👋
</Typography>

<Typography
  variant="h4"
  sx={{
    mt: 2,
    color: "#60a5fa",
    fontWeight: "bold",
  }}
>
  {user?.name || "Rider"}
</Typography>
        <Typography
          sx={{
            color: "gray",
            mt: 1,
            fontSize: "18px",
          }}
        >
          Smart AI Ride Booking Dashboard
        </Typography>

      </Box>

      {/* TOP GRID */}
      <Grid
        container
        spacing={4}
        justifyContent="center"
      >

        {/* WEATHER CARD */}
        <Grid item xs={12} md={5}>

          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 5,
             background:
"rgba(255,255,255,0.15)",
color: "#fff",
backdropFilter:
"blur(20px)",
              
            }}
          >

            <Typography
              variant="h5"
              fontWeight="bold"
            >
              Live Weather
            </Typography>

            <Typography sx={{ mt: 2 }}>
               Temperature:
              {weather?.temperature} °C
            </Typography>

            <Typography>
               Wind Speed:
              {weather?.windspeed} km/h
            </Typography>

            <Typography>
               Wind Direction:
              {weather?.winddirection}°
            </Typography>

            <Typography>
               Time:
              {weather?.time}
            </Typography>

          </Paper>

        </Grid>

        {/* AI CARD */}
        <Grid item xs={12} md={5}>

          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 5,
              background:
                "rgba(255,255,255,0.7)",
              backdropFilter: "blur(10px)",
            }}
          >

            <Typography
              variant="h5"
              fontWeight="bold"
            >
              AI Recommendation
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontSize: "20px",
                fontWeight: "bold",
                lineHeight: 1.8,
              }}
            >
              {recommendation}
            </Typography>

          </Paper>

        </Grid>

      </Grid>

      {/* VEHICLE SECTION */}
      <Box sx={{ mt: 8 }}>

        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
        >
          Choose Your Ride
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 5,
            mt: 5,
            flexWrap: "wrap",
          }}
        >

          <Button
            variant="contained"
            color="error"
            sx={{
  width: 220,
  height: 220,
  borderRadius: 6,
  fontSize: "26px",
  fontWeight: "bold",
  background:
    "linear-gradient(135deg,#ef4444,#dc2626)",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.4)",
}}
            onClick={() => selectVehicle("bike")}
          >
            BIKE
          </Button>

          <Button
            variant="contained"
            color="warning"
            sx={{
  width: 220,
  height: 220,
  borderRadius: 6,
  fontSize: "26px",
  fontWeight: "bold",
  background:
"linear-gradient(135deg,#f59e0b,#d97706)",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.4)",
}}
            onClick={() => selectVehicle("auto")}
          >
             AUTO
          </Button>

          <Button
            variant="contained"
            color="success"
           sx={{
  width: 220,
  height: 220,
  borderRadius: 6,
  fontSize: "26px",
  fontWeight: "bold",
  background:
"linear-gradient(135deg,#22c55e,#16a34a)",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.4)",
}}
            onClick={() => selectVehicle("cab")}
          >
            CAB
          </Button>

        </Box>

      </Box>

    <Grid
  container
  spacing={4}
  sx={{ mt: 8 }}
>

  {/* 🎉 OFFERS LEFT SIDE */}
  <Grid item xs={12} md={7}>

    <Paper
      elevation={8}
      sx={{
        p: 4,
        borderRadius: 5,
        height: "100%",
        background:
          "rgba(255,255,255,0.85)",
        backdropFilter: "blur(10px)",
      }}
    >

      <Typography
        variant="h4"
        fontWeight="bold"
      >
         Latest Offers & Events
      </Typography>

      <Box sx={{ mt: 3 }}>

        {offers.map((offer) => (

          <Paper
            key={offer._id}
            elevation={3}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 4,
              background:
                "linear-gradient(to right, #ffffff, #f5f7fa)",
            }}
          >

            <Typography
              variant="h5"
              fontWeight="bold"
            >
              {offer.title}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {offer.description}
            </Typography>

          </Paper>
        ))}

      </Box>

    </Paper>

  </Grid>

  {/* 🚕 DRIVER REQUEST RIGHT SIDE */}
  <Grid item xs={12} md={5}>

    <Paper
      elevation={8}
      sx={{
        p: 5,
        borderRadius: 5,
        textAlign: "center",
        height: "100%",
        background:
          "rgba(255,255,255,0.85)",
        backdropFilter: "blur(10px)",
      }}
    >

      <Typography
        variant="h4"
        fontWeight="bold"
      >
        Become a Driver
      </Typography>

      <Typography
        sx={{
          mt: 3,
          fontSize: "18px",
          color: "gray",
          lineHeight: 1.8,
        }}
      >
        Join our smart AI ride platform
        and start earning money with
        flexible driving opportunities.
      </Typography>

      <Button
        variant="contained"
        sx={{
          mt: 5,
          px: 5,
          py: 2,
          borderRadius: 4,
          fontSize: "18px",
          fontWeight: "bold",
          boxShadow: 5,
        }}
        onClick={requestform}
      >
        Request Driver
      </Button>

    </Paper>

  </Grid>

</Grid>
<Footer/>
   </Box>
</Box>
);
};

export default RiderDash;