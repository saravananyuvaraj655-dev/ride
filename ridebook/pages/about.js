import {
  Typography,
  Box,
  Paper,
  Grid,
  Divider,
  Card,
  CardContent,
} from "@mui/material";
import React from "react";

const About = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
        py: 6,
        px: 3,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          maxWidth: "1150px",
          mx: "auto",
          borderRadius: "28px",
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        {/* Hero Section */}
        <Box
          sx={{
            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
            color: "white",
            textAlign: "center",
            py: 6,
            px: 3,
          }}
        >
          <Typography variant="h3" fontWeight="bold">
           RideNova
          </Typography>

          <Typography sx={{ mt: 2, fontSize: "18px", opacity: 0.95 }}>
           AI Powered Smart Mobility Platform
          </Typography>
        </Box>

        <Box sx={{ p: 5 }}>
          <Divider sx={{ my: 5 }} />

<Typography
  variant="h5"
  fontWeight="bold"
  color="primary"
>
  🌟 Why RideNova?
</Typography>

<Typography
  sx={{
    mt: 2,
    lineHeight: 2,
    color: "#444",
  }}
>
  RideNova combines Artificial Intelligence,
  Real-Time Navigation, Smart Pricing,
  Driver Management and Cloud Technology
  into one powerful transportation platform.
  Our mission is to provide safer,
  smarter and faster mobility solutions.
</Typography>

<Grid container spacing={3} sx={{ mt: 3, px: 4 }}>
  {[
    { value: "10K+", label: "Happy Riders" },
    { value: "500+", label: "Active Drivers" },
    { value: "25K+", label: "Completed Trips" },
    { value: "99%", label: "Customer Satisfaction" },
  ].map((item, index) => (
    <Grid item xs={6} md={3} key={index}>
      <Paper
        sx={{
          textAlign: "center",
          p: 2,
          borderRadius: 3,
          background:
            "linear-gradient(135deg,#2563eb,#3b82f6)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          {item.value}
        </Typography>

        <Typography>
          {item.label}
        </Typography>
      </Paper>
    </Grid>
  ))}
</Grid>

          <Divider sx={{ my: 5 }} />
          <Typography
            variant="h5"
            fontWeight="bold"
            color="secondary"
            gutterBottom
          >
            ✨ Key Features
          </Typography>

          <Grid container spacing={3} sx={{ mt: 1 }}>
            {[
  {
    title: "🤖 AI Route Optimization",
    text: "Machine learning powered route prediction for faster travel.",
  },
  {
    title: "📍 Real-Time Tracking",
    text: "Track drivers and rides with live map updates.",
  },
  {
    title: "💰 Dynamic Fare Prediction",
    text: "Accurate fare estimation based on distance and vehicle type.",
  },
  {
    title: "🚖 Multi Vehicle Booking",
    text: "Book Bike, Auto and Cab rides instantly.",
  },
  {
    title: "🔒 Secure Authentication",
    text: "Safe login and protected account management.",
  },
  {
    title: "📊 Smart Analytics",
    text: "Monitor ride statistics, earnings and performance.",
  },
].map((item, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card
                  sx={{
                    borderRadius: "18px",
                    height: "100%",
                    boxShadow: 4,
                  }}
                >
                  <CardContent>
                    <Typography fontWeight="bold" fontSize="20px">
                      {item.title}
                    </Typography>

                    <Typography sx={{ mt: 1, color: "#555" }}>
                      {item.text}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Divider sx={{ my: 5 }} />

          {/* How To Use */}
          <Typography
            variant="h5"
            fontWeight="bold"
            color="success.main"
            gutterBottom
          >
            📱 How to Use
          </Typography>

          <Box sx={{ pl: 2, lineHeight: 2.2, fontSize: "17px", color: "#333" }}>
            <Typography>1️⃣ Sign Up / Login</Typography>
            <Typography>2️⃣ Select Vehicle Type</Typography>
            <Typography>3️⃣ Enter Pickup Location</Typography>
            <Typography>4️⃣ Enter Destination</Typography>
            <Typography>5️⃣ Check Route & Price</Typography>
            <Typography>6️⃣ Confirm Ride</Typography>
            <Typography>7️⃣ Enjoy Safe Journey</Typography>
          </Box>

          <Divider sx={{ my: 5 }} />

          {/* Guidelines + Support */}
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                fontWeight="bold"
                color="warning.main"
                gutterBottom
              >
                🤝 Community Rules
              </Typography>

              <Typography sx={{ lineHeight: 2, color: "#444" }}>
                ✔ Respect drivers and riders <br />
                ✔ Enter correct locations <br />
                ✔ No fake accounts <br />
                ✔ No abusive language <br />
                ✔ Keep rides safe and clean
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                fontWeight="bold"
                color="error.main"
                gutterBottom
              >
                📞 Customer Support
              </Typography>

              <Typography sx={{ lineHeight: 2, color: "#444" }}>
                📍 Available 24 / 7 <br />
                📞 +91 98765 43210 <br />
                📧 support@rideapp.com <br />
                🌐 www.rideapp.com
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 5 }} />

          {/* Footer */}
          <Typography
  align="center"
  color="gray"
>
  🚕 RideNova © 2026 | AI Powered Smart Mobility Platform
</Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default About;