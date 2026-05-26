import React, {
  useState,
  useEffect,
} from "react";

import {
  Box,
  Button,
  Container,
  Typography,
  Stack,
} from "@mui/material";

import DirectionsBikeIcon
from "@mui/icons-material/DirectionsBike.js";

import DownloadIcon
from "@mui/icons-material/Download.js";

import ExploreIcon
from "@mui/icons-material/Explore.js";

import { useRouter }
from "next/router";

export default function IndexPage() {

  // =========================
  // STATES
  // =========================

  const [
    deferredPrompt,
    setDeferredPrompt,
  ] = useState(null);

  const [
    showInstall,
    setShowInstall,
  ] = useState(false);

  const router = useRouter();

  // =========================
  // INSTALL PROMPT
  // =========================

  useEffect(() => {

    const handler = (e) => {

      e.preventDefault();

      setDeferredPrompt(e);

      setShowInstall(true);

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

  // =========================
  // NAVIGATE
  // =========================

  function move() {

    router.push("/login");

  }

  // =========================
  // INSTALL APP
  // =========================

  const handleInstallClick =
    async () => {

    if (!deferredPrompt)
      return;

    deferredPrompt.prompt();

    const {
      outcome,
    } =
      await deferredPrompt.userChoice;

    console.log(
      "Install Result:",
      outcome
    );

    setDeferredPrompt(null);

    setShowInstall(false);

  };

  // =========================
  // UI
  // =========================

  return (

    <Box
      sx={{

        minHeight: "100vh",

        backgroundImage:
          "url('/back.jpeg')",

        backgroundSize:
          "cover",

        backgroundPosition:
          "center",

        backgroundRepeat:
          "no-repeat",

        display: "flex",

        alignItems: "center",

        justifyContent:
          "center",

        px: 2,

      }}
    >

      {/* DARK OVERLAY */}

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "rgba(0,0,0,0.6)",
        }}
      />

      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >

        {/* GLASS CARD */}

        <Box
          sx={{

            backdropFilter:
              "blur(14px)",

            background:
              "rgba(255,255,255,0.12)",

            border:
              "1px solid rgba(255,255,255,0.2)",

            borderRadius: 6,

            p: {
              xs: 4,
              md: 7,
            },

            textAlign: "center",

            boxShadow:
              "0 8px 32px rgba(0,0,0,0.3)",

          }}
        >

          {/* ICON */}

          <DirectionsBikeIcon
            sx={{
              fontSize: 90,
              color: "#22c55e",
              mb: 3,
            }}
          />

          {/* TITLE */}

          <Typography
            variant="h2"
            fontWeight="bold"
            sx={{
              color: "white",
              mb: 2,
              fontSize: {
                xs: "2.5rem",
                md: "4rem",
              },
            }}
          >

            RideGo AI

          </Typography>

          {/* SUBTITLE */}

          <Typography
            variant="h6"
            sx={{
              color: "#e2e8f0",
              mb: 5,
              lineHeight: 1.8,
            }}
          >

            AI Powered Smart Ride
            Booking Platform for
            fast, secure and affordable
            transportation with
            live tracking, smart
            driver allocation and
            intelligent route prediction.

          </Typography>

          {/* BUTTONS */}

          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={3}
            justifyContent="center"
          >

            {/* EXPLORE */}

            <Button
              variant="contained"
              size="large"
              startIcon={
                <ExploreIcon />
              }
              onClick={move}
              sx={{

                px: 5,

                py: 1.8,

                fontSize: "18px",

                borderRadius: 4,

                fontWeight: "bold",

                background:
                  "linear-gradient(to right,#16a34a,#22c55e)",

                boxShadow:
                  "0 4px 20px rgba(34,197,94,0.4)",

              }}
            >

              Explore Platform

            </Button>

            {/* INSTALL */}

            {
              showInstall && (

                <Button
                  variant="contained"
                  size="large"
                  startIcon={
                    <DownloadIcon />
                  }
                  onClick={
                    handleInstallClick
                  }
                  sx={{

                    px: 5,

                    py: 1.8,

                    fontSize: "18px",

                    borderRadius: 4,

                    fontWeight: "bold",

                    background:
                      "linear-gradient(to right,#2563eb,#3b82f6)",

                    boxShadow:
                      "0 4px 20px rgba(59,130,246,0.4)",

                  }}
                >

                  Install App

                </Button>

              )
            }

          </Stack>

        </Box>

      </Container>

    </Box>
  );
}