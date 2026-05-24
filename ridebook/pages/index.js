import React, {
  useEffect,
  useState,
} from "react";

import {
  Box,
  Typography,
  Button,
} from "@mui/material";

import { useRouter }
from "next/router";

const IndexPage = () => {

  const router = useRouter();

  // 🔥 PWA Install State
  const [installPrompt,
    setInstallPrompt] =
    useState(null);

  // 🔥 Capture Install Event
  useEffect(() => {

    const handler = (e) => {

      e.preventDefault();

      setInstallPrompt(e);

    };

    window.addEventListener(
      "beforeinstallprompt",
      handler
    );

    return () => {

      window.removeEventListener(
        "beforeinstallprompt",
        handler
      );

    };

  }, []);

  // 🔥 Install App
  const installApp =
    async () => {

      if (!installPrompt) {

        alert(
          "Install option not available yet"
        );

        return;

      }

      installPrompt.prompt();

      const result =
        await installPrompt.userChoice;

      console.log(result);

      if (
        result.outcome ===
        "accepted"
      ) {

        console.log(
          "PWA Installed"
        );

      }

      setInstallPrompt(null);

    };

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

      {/* 🔥 DARK OVERLAY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "rgba(0,0,0,0.55)",
        }}
      />

      {/* 🔥 CONTENT */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          color: "white",
          px: 3,
        }}
      >

        {/* 🔥 TITLE */}
        <Typography
          variant="h2"
          fontWeight="bold"
        >
          🚖 RideGo
        </Typography>

        {/* 🔥 SUBTITLE */}
        <Typography
          sx={{
            mt: 3,
            fontSize: "24px",
            maxWidth: "700px",
            margin: "auto",
            lineHeight: 1.8,
          }}
        >
          AI Powered Smart Ride
          Booking Platform for
          safe, fast and affordable
          travel experience.
        </Typography>

        {/* 🔥 BUTTONS */}
        <Box
          sx={{
            mt: 5,
            display: "flex",
            justifyContent:
              "center",
            gap: 3,
            flexWrap: "wrap",
          }}
        >

          {/* LOGIN */}
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius:
                "12px",
              fontSize: "18px",
            }}
            onClick={() =>
              router.push(
                "/login"
              )
            }
          >
            Login
          </Button>

          {/* SIGNUP */}
          <Button
            variant="outlined"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius:
                "12px",
              fontSize: "18px",
              color: "white",
              borderColor:
                "white",

              "&:hover": {
                borderColor:
                  "white",
              },
            }}
            onClick={() =>
              router.push(
                "/signup"
              )
            }
          >
            Sign Up
          </Button>

          {/* INSTALL */}
          <Button
            variant="contained"
            color="success"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius:
                "12px",
              fontSize: "18px",
              fontWeight: "bold",
            }}
            onClick={installApp}
          >
            Install App
          </Button>

        </Box>

      </Box>

    </Box>
  );
};

export default IndexPage;