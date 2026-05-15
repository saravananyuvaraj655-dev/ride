import { Box, Typography, Paper, Button } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const DriverDash = () => {

  const [driver, setdriver] = useState(null);
const[driver2,setdriver2]=useState(null);
const[ride,setride]=useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const getLogin = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5001/getdetails");
   const res1=await axios.get("http://localhost:5001/getdriver");
   const res2=await axios.get("http://localhost:5001/getriderequest")
         setdriver2(res1.data);
        setdriver(res.data);
        setride(res2.data);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    getLogin();
  }, []);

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

  return (

    <div>

      <Box>

        {/* Welcome */}
        <Typography
          style={{
            fontSize: '30px',
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '20px'
          }}
        >
          Welcome {driver?.name}
        </Typography>
 <Button variant='contained' style={{width:'60px', height:'100px', marginLeft:'400px'}}>Total Ride<br></br>
 {driver2?.ride}</Button>
 <Button variant='contained' color='error' style={{width:'60px',height:'100px', marginLeft:'50px'}}>total earnings<br></br>{driver2?.earnings}</Button>
        {/* 🌤 Weather Box */}
        <Paper
  elevation={5}
  sx={{
    width: "400px",
    margin: "40px auto",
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

<Box>

</Box>
      </Box>

    </div>
  )
}

export default DriverDash;