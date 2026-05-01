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
            🚕 About Ride Booking App
          </Typography>

          <Typography sx={{ mt: 2, fontSize: "18px", opacity: 0.95 }}>
            Safe • Fast • Affordable • Smart Travel
          </Typography>
        </Box>

        <Box sx={{ p: 5 }}>
          {/* Intro */}
          <Typography
            variant="h5"
            fontWeight="bold"
            color="primary"
            gutterBottom
          >
            Why Choose Our App?
          </Typography>

          <Typography
            sx={{
              fontSize: "17px",
              lineHeight: 2,
              color: "#444",
              textAlign: "justify",
            }}
          >
            Our Ride Booking App helps users travel easily with Bike, Auto, and
            Cab booking services. It offers smart route guidance, live location
            tracking, fare estimation, and a smooth booking experience for daily
            commuters, students, office workers, and tourists.
          </Typography>

          <Divider sx={{ my: 5 }} />

          {/* Feature Cards */}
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
                title: "📍 Smart Navigation",
                text: "Find best routes with shortest time and distance.",
              },
              {
                title: "💰 Transparent Pricing",
                text: "Fare shown before booking based on vehicle and distance.",
              },
              {
                title: "🚗 Multiple Vehicles",
                text: "Choose Bike, Auto, or Cab anytime.",
              },
              {
                title: "🛡 Safe Travel",
                text: "Trusted rides with secure booking experience.",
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
          <Typography align="center" color="gray">
            © 2026 Ride Booking App | Powered by Smart Mobility
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default About;