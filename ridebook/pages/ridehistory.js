import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const RideHistory = () => {

  const [details, setdetails] =
    useState([]);

  useEffect(() => {

    const getHistory =
      async () => {

        try {

          const res =
           await axios.get(
  "https://ride-2.onrender.com/gethistory"
);

          setdetails(
            res.data||[]);

        } catch (err) {

          console.error(err);

        }
      };

    getHistory();

  }, []);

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
      🚖 RideNova Ride History
    </Typography>

    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        flexWrap: "wrap",
      }}
    >
      <Paper
        sx={{
          p: 2,
          flex: 1,
          borderRadius: 3,
          background:
            "linear-gradient(135deg,#2563eb,#3b82f6)",
          color: "white",
        }}
      >
        <Typography variant="h6">
          Total Rides
        </Typography>

        <Typography variant="h4">
          {details.length}
        </Typography>
      </Paper>

      <Paper
        sx={{
          p: 2,
          flex: 1,
          borderRadius: 3,
          background:
            "linear-gradient(135deg,#16a34a,#22c55e)",
          color: "white",
        }}
      >
        <Typography variant="h6">
          Total Earnings
        </Typography>

        <Typography variant="h4">
          ₹
          {details.reduce(
            (sum, item) =>
              sum +
              Number(item.earnings || 0),
            0
          )}
        </Typography>
      </Paper>
    </Box>

    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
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
              Earnings
            </TableCell>

            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Date & Time
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {details.length > 0 ? (
            details.map((item, index) => (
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

                <TableCell
                  sx={{
                    color: "#16a34a",
                    fontWeight: "bold",
                  }}
                >
                  ₹{item.earnings}
                </TableCell>

                <TableCell>
                  {new Date(
                    item.time
                  ).toLocaleString()}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={7}
                align="center"
              >
                No Ride History Found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>

    <Paper
      sx={{
        mt: 3,
        p: 2,
        borderRadius: 3,
        background:
          "rgba(255,255,255,0.1)",
        color: "white",
        textAlign: "center",
      }}
    >
      🚀 RideNova Analytics Dashboard
      <br />
      View completed rides, earnings,
      driver performance and trip history
      in one place.
    </Paper>
  </Box>
);
};

export default RideHistory;