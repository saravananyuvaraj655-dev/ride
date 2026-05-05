import { Button, Typography } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const admindash = () => {

  const[rider,setrider]=useState(0);
  const[driver,setdriver]=useState(0);
 useEffect(() => {
    const getrider = async () => {
      try {
        const res = await axios.get("http://localhost:5001/getrider");
        
        setrider(res.data.totalRiders);
        setdriver(res.data.totalDrivers);

      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };    getrider();
  }, []);

  return (
    <div>
      <br></br>
        <Typography style={{textAlign:'center', fontSize:'30px'}}><b>Welcome Admin</b></Typography>
        <br></br><br></br>
        <Button color='error'  variant='contained'  sx={{
            width: "120px",height: "120px",fontSize: "18px",borderRadius: "20px", marginLeft:'400px'
          }}>Riders<br></br>{rider}</Button>
        <Button sx={{
            width: "120px",height: "120px",fontSize: "18px",borderRadius: "20px",marginLeft:'50px'
          }} variant='contained'>Drivers<br></br>{driver}</Button>
           <Button sx={{ width: "120px",height: "120px",fontSize: "18px",  borderRadius: "20px",marginLeft:'50px'
          }} variant='contained' color='success'>Drivers<br></br>44</Button>
          
        </div>
  )
}

export default admindash