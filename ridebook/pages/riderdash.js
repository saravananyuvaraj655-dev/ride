import { Typography, Box, Button, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const RiderDash = () => {

  const [user, setUser] = useState(null);

  const [offers, setOffers] = useState([]);

  // 🌤 Weather State
  const [weather, setWeather] = useState(null);

  const router = useRouter();

  // 🔥 Get User Details
  useEffect(() => {

    const getLogin = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5001/getdetails"
        );

        console.log("API DATA:", res.data);

        setUser(res.data);

      } catch (err) {

        console.error("Error fetching user:", err);

      }
    };

    getLogin();

  }, []);

  // 🌤 Get Live Weather Using GPS
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        console.log(lat, lon);

        try {

          const res = await axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
          );

          console.log(res.data);

          setWeather(res.data.current_weather);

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

  // 🔥 Get Offers
  useEffect(() => {

    const getOffers = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5001/getoffers"
        );

        setOffers(res.data);

      } catch (err) {

        console.log(err);

      }
    };

    getOffers();

  }, []);

  // 🔥 Driver Request Page
  function requestform() {

    router.push("/driverrequest");

  }

  // 🔥 Vehicle Selection
  const selectVehicle = (type) => {

    router.push({
      pathname: "/routeform",
      query: {
        vehicle: type,
      },
    });
  };

  return (

    <Box sx={{ padding: "20px" }}>

      {/* Welcome */}
      <Typography
        variant="h5"
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          mt: 2
        }}
      >
        Welcome, {user?.name || user?.email || "Loading..."}
      </Typography>

      {/* Subtitle */}
      <Typography
        sx={{
          textAlign: "center",
          color: "gray",
          mt: 1
        }}
      >
        Choose your ride
      </Typography>

      {/* 🌤 Weather Box */}
      <Paper
        elevation={5}
        sx={{
          width: "400px",
          margin: "30px auto",
          padding: "25px",
          borderRadius: "20px",
          background: "#e3f2fd",
        }}
      >

        <Typography
          variant="h5"
          fontWeight="bold"
        >
          🌤 Live Weather
        </Typography>

        <Typography sx={{ mt: 2 }}>
          🌡 Temperature: {weather?.temperature} °C
        </Typography>

        <Typography>
          🌬 Wind Speed: {weather?.windspeed} km/h
        </Typography>

        <Typography>
          🧭 Wind Direction: {weather?.winddirection}°
        </Typography>

        <Typography>
          ⏰ Time: {weather?.time}
        </Typography>

      </Paper>

      {/* Vehicle Buttons */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 5,
          mt: 8,
          flexWrap: "wrap",
        }}
      >

        {/* Bike */}
        <Button
          variant="contained"
          color="error"
          sx={{
            width: "120px",
            height: "120px",
            fontSize: "18px",
            borderRadius: "20px",
          }}
          onClick={() => selectVehicle("bike")}
        >
          🏍 Bike
        </Button>

        {/* Auto */}
        <Button
          variant="contained"
          color="warning"
          sx={{
            width: "120px",
            height: "120px",
            fontSize: "18px",
            borderRadius: "20px",
          }}
          onClick={() => selectVehicle("auto")}
        >
          🛺 Auto
        </Button>

        {/* Cab */}
        <Button
          variant="contained"
          color="success"
          sx={{
            width: "120px",
            height: "120px",
            fontSize: "18px",
            borderRadius: "20px",
          }}
          onClick={() => selectVehicle("cab")}
        >
          🚗 Cab
        </Button>

      </Box>

      {/* Driver Request */}
      <br /><br />

      <Typography>
        If you want to become a driver and earn money
      </Typography>

      <br />

      <Button
        variant="contained"
        onClick={requestform}
      >
        Request Driver
      </Button>

      {/* Offers */}
      <Box sx={{ mt: 5 }}>

        <Typography
          variant="h5"
          fontWeight="bold"
        >
          🎉 Latest Offers & Events
        </Typography>

        {offers.map((offer) => (

          <Paper
            key={offer._id}
            sx={{
              p: 3,
              mt: 2,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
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

    </Box>
  );
};

export default RiderDash;