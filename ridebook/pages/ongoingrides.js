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
        const res = await axios.get(  "https://ride-2.onrender.com/getongoingrides" );
       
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
  <Box
    sx={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
      p: 4,
    }}
  >
    <Typography
      variant="h3"
      align="center"
      sx={{
        color: "white",
        fontWeight: "bold",
        mb: 4,
      }}
    >
      🚖 RideNova Ongoing Rides
    </Typography>

    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
      }}
    >
      <Paper
        sx={{
          flex: 1,
          p: 2,
          borderRadius: 3,
          background:
            "linear-gradient(135deg,#2563eb,#3b82f6)",
          color: "white",
        }}
      >
        <Typography variant="h6">
          Active Rides
        </Typography>

        <Typography variant="h4">
          {rides.length}
        </Typography>
      </Paper>
    </Box>

    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        backdropFilter: "blur(20px)",
      }}
    >
      <Table>
        <TableHead>
          <TableRow
            sx={{
              background:
                "linear-gradient(90deg,#2563eb,#3b82f6)",
            }}
          >
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Ride ID
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Rider ID
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Driver ID
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Pickup
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Drop
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Status
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {rides.length > 0 ? (
            rides.map((item, index) => (
              <TableRow key={index} hover>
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
                  <Box
                    sx={{
                      bgcolor:
                        item.status === "Completed"
                          ? "#22c55e"
                          : "#f59e0b",
                      color: "white",
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      textAlign: "center",
                    }}
                  >
                    {item.status}
                  </Box>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={6}
                align="center"
              >
                No Ongoing Rides
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>

    <Button
      fullWidth
      variant="contained"
      onClick={move}
      sx={{
        mt: 3,
        py: 1.5,
        borderRadius: 3,
        fontWeight: "bold",
        background:
          "linear-gradient(90deg,#2563eb,#3b82f6)",
      }}
    >
      Back To Dashboard
    </Button>
  </Box>
);
};

export default OngoingRides;