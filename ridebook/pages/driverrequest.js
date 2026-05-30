import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";

import axios from "axios";
import React, { useState } from "react";

const DriverRequest = () => {

  const [data, setData] = useState({
    vehicle: "",
    lic: "",
  });

  // Handle Input
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "https://ride-2.onrender.com/driverrequest",
        data
      );

      alert(res.data.message);

      // Reset form
      setData({
        vehicle: "",
        lic: "",
      });

    } catch (err) {
      console.error(err);

      alert("Request failed ❌");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <Card
        sx={{
          width: 380,
          padding: 3,
          borderRadius: 4,
          boxShadow: 5,
        }}
      >
        <CardContent>

          <Typography
            align="center"
            variant="h5"
            fontWeight="bold"
            gutterBottom
          >
            🚗 Driver Request
          </Typography>

          <form onSubmit={handleSubmit}>

            {/* Vehicle */}
            <TextField
              label="Vehicle Type"
              name="vehicle"
              fullWidth
              value={data.vehicle}
              onChange={handleChange}
              margin="normal"
            />

            {/* License */}
            <TextField
              label="License Number"
              name="lic"
              fullWidth
              value={data.lic}
              onChange={handleChange}
              margin="normal"
            />

            {/* Button */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: "bold",
              }}
            >
              Submit Request
            </Button>

          </form>

        </CardContent>
      </Card>
    </Box>
  );
};

export default DriverRequest;