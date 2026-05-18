import React from "react";

import {
  Box,
  Typography,
  Button,
} from "@mui/material";

import { useRouter } from "next/router";

const IndexPage = () => {

  const router = useRouter();

  return (

    <Box
      sx={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url('/back.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >

      {/* DARK OVERLAY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "rgba(0,0,0,0.5)",
        }}
      />

      {/* CONTENT */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          color: "white",
          px: 3,
        }}
      >

        {/* TITLE */}
        <Typography
          variant="h2"
          fontWeight="bold"
        >
          🚖 RideGo
        </Typography>

        {/* SUBTITLE */}
        <Typography
          sx={{
            mt: 3,
            fontSize: "24px",
            maxWidth: "700px",
            margin: "auto",
            lineHeight: 1.8,
          }}
        >
          AI Powered Smart Ride Booking
          Platform for safe, fast and
          affordable travel experience.
        </Typography>

        {/* BUTTONS */}
        <Box
          sx={{
            mt: 5,
            display: "flex",
            justifyContent: "center",
            gap: 3,
            flexWrap: "wrap",
          }}
        >

          <Button
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: "12px",
              fontSize: "18px",
            }}
            onClick={() =>
              router.push("/login")
            }
          >
            Login
          </Button>

          <Button
            variant="outlined"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: "12px",
              fontSize: "18px",
              color: "white",
              borderColor: "white",
              "&:hover": {
                borderColor: "white",
              },
            }}
            onClick={() =>
              router.push("/signup")
            }
          >
            Sign Up
          </Button>

        </Box>

      </Box>

    </Box>
  );
};

export default IndexPage;