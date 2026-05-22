import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {Box, Typography,Table, TableBody,  TableCell, TableContainer,TableHead,  TableRow,Paper,Button,} from "@mui/material";
import { useRouter } from "next/router";

const OngoingRides = () => {

  const [rides, setrides] =
    useState([]);
const router=useRouter();
  // 🔥 Fetch Ongoing Rides
  useEffect(() => {

    const getDrivers = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5001/getongoingrides"
        );

        console.log(res.data);

        setrides(res.data);

      } catch (err) {

        console.error(err);

      }
    };

    getDrivers();

  }, []);
  function move(){
    router.push("/Admindash");
  }

  return (

    <Box sx={{ p: 4 }}>

      {/* PAGE TITLE */}
      <Typography
        variant="h4"
        fontWeight="bold"
        align="center"
        sx={{ mb: 5 }}
      >
        🚖 Ongoing Rides
      </Typography>

      {/* TABLE */}
      <TableContainer
        component={Paper}
        elevation={6}
        sx={{
          borderRadius: "20px",
        }}
      >

        <Table>

          {/* TABLE HEAD */}
          <TableHead>

            <TableRow
              sx={{
                background:
                  "#1976d2",
              }}
            >

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Ride ID
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Rider ID
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Driver ID
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Pickup
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Drop
              </TableCell>
           <TableCell sx={{color: "white",fontWeight: "bold",}}>Status</TableCell>
            </TableRow>
          </TableHead>
          {/* TABLE BODY */}
          <TableBody>
            {rides.length > 0 ? (
              rides.map((item, index) => (
                <TableRow
                  key={index}
                  hover
                >
                  <TableCell>
                    {item.rideId}
                  </TableCell>
                  <TableCell>
                    {item.riderId}
                  </TableCell>
                  <TableCell>
                    {item.driverId}
                  </TableCell>
                  <TableCell>
                    {item.pickup}
                  </TableCell>
                  <TableCell>
                    {item.drop}
                  </TableCell>
                   <TableCell>
                    {item.status}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"> No Ongoing Rides</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer><br></br>
<Button variant="contained" onClick={move}>back to home</Button>
    </Box>
  );
};

export default OngoingRides;