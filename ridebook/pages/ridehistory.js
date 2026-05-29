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
              "http://localhost:5001/gethistory"
            );

          setdetails(
            res.data
          );

        } catch (err) {

          console.error(err);

        }
      };

    getHistory();

  }, []);

  return (

    <Box sx={{ p: 4 }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        align="center"
        sx={{ mb: 4 }}
      >
        🚖 Ride History
      </Typography>

      <TableContainer
        component={Paper}
        elevation={5}
        sx={{
          borderRadius: "15px",
        }}
      >

        <Table>

          <TableHead>

            <TableRow
              sx={{
                backgroundColor:
                  "#1976d2",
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
                Time
              </TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {details.length > 0 ? (

              details.map(
                (item, index) => (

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
                      ₹{item.earnings}
                    </TableCell>

                    <TableCell>
                      {new Date(
                        item.time
                      ).toLocaleString()}
                    </TableCell>

                  </TableRow>

                )
              )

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

    </Box>

  );
};

export default RideHistory;