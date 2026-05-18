import { Box, Typography, Paper, Button, Card, CardContent } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Footer from './components/Footer';
import { Drawer } from '@mui/material';
const DriverDash = () => {

  const [driver, setdriver] = useState(null);
const[driver2,setdriver2]=useState(null);
const[ride,setride]=useState(null);
  const [weather, setWeather] = useState(null);
 const [open, setOpen] = useState(false);

const toggleDrawer = (newOpen) => () => {
  setOpen(newOpen);
};

const DrawerList = (
  <Box
    sx={{ width: 250, padding: 3 }}
    role="presentation"
  >
    <Typography variant="h5" fontWeight="bold">
      Driver Menu
    </Typography>

    <Button
      fullWidth
      variant="contained"
      sx={{ mt: 3 }}
    >
      Dashboard
    </Button>

    <Button
      fullWidth
      variant="contained"
      color="success"
      sx={{ mt: 2 }}
    >
      Earnings
    </Button>

    <Button
      fullWidth
      variant="contained"
      color="error"
      sx={{ mt: 2 }}
    >
      Logout
    </Button>
  </Box>
);
  useEffect(() => {
    const getLogin = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5001/getdetails");
   const res1=await axios.get("http://localhost:5001/getdriver");
   const res2=await axios.get("http://localhost:5001/getriderequest")
         setdriver2(res1.data);
        setdriver(res.data);
        console.log(res2.data);
        setride(res2.data);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    getLogin();
  }, []);

 const accept = async (rid) => {

  try {
    console.log(rid)
    const res = await axios.post(
      "http://localhost:5001/Acceptride",
      {
  rideId: rid});
    alert(res.data.message);

    // 🔥 Remove accepted ride instantly
    setride((prev) =>
      prev.filter((item) => item.rideId !== rid)
    );

  } catch (err) {

    console.log(err);

  }
};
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
  <Button
  variant="contained"
  onClick={toggleDrawer(true)}
  sx={{
    margin: '20px'
  }}
>
  Open Menu
</Button>

<Drawer
  open={open}
  onClose={toggleDrawer(false)}
>
  {DrawerList}
</Drawer>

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
        </Typography><br></br><br></br>
 <Button variant='contained' style={{width:'150px', height:'150px', marginLeft:'350px'}}>Total Ride<br></br>
 {driver2?.ride}</Button>
 <Button variant='contained' color='error' style={{width:'150px',height:'150px', marginLeft:'50px'}}>total earnings<br></br>{driver2?.earnings}</Button>
 <Button variant='contained' color='success' style={{width:'150px',height:'150px', marginLeft:'50px'}}>Todays Requests<br></br>{ride?.length || 0}</Button>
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
     
    }}
  >

    {ride?.map((item, index) => (

      <Card
        key={index}
        elevation={6}
        sx={{
          width: "350px",
          borderRadius: "20px",
          background:
            "linear-gradient(to right, #ffffff, #f5f7fa)",
        }}
      >

        <CardContent>

          {/* Rider ID */}
          <Typography
            variant="h6"
            fontWeight="bold"
          >
            👤 {item.customId}
          </Typography>
      <Typography sx={{ mt: 2 }}>
            name:
            <b> {item.name}</b>
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Pickup:
            <b> {item.pickup}</b>
          </Typography>

          {/* Drop */}
          <Typography sx={{ mt: 1 }}>
             Drop:
            <b> {item.drop}</b>
          </Typography>

          {/* Vehicle */}
          <Typography sx={{ mt: 1 }}>
             Vehicle:
            <b> {item.vehicle}</b>
          </Typography>

          {/* Price */}
          <Typography sx={{ mt: 1 }}>
             Price:
            <b> ₹ {item.price}</b>
          </Typography>

          {/* Distance */}
          <Typography sx={{ mt: 1 }}>
            Distance:
            <b> {item.distance} km</b>
          </Typography>

          {/* Button */}
          <Button
            variant="contained"
            color="success"
           onClick={() => accept(item.rideId)}
            sx={{
              mt: 3,
              borderRadius: "12px",
              fontWeight: "bold",
            }}
          >
            Accept Ride
          </Button>
           <Button
            variant="contained"
            color="error"
            sx={{
              mt: 3,
              borderRadius: "12px",
              fontWeight: "bold",
              marginLeft:'30px'}}>
            Reject Ride  </Button>
        </CardContent>
      </Card>
    ))}
  </Box>
</Box>
</Box>
      </Box>
<Footer/>
    </div>
  )
}

export default DriverDash;