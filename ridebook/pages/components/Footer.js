import React from "react";

import {
  Box,
  Typography,
} from "@mui/material";

const Footer = () => {

  return (

    <Box
      sx={{
        background: "#0f172a",
        color: "white",
        py: 4,
        px: 3,
        mt: 8,
      }}
    >

      {/* APP NAME */}
      <Typography
        variant="h5"
        fontWeight="bold"
        align="center"
      >
        🚖 RideGo
      </Typography>

      {/* DESCRIPTION */}
      <Typography
        align="center"
        sx={{
          mt: 2,
          color: "#cbd5e1",
          maxWidth: "700px",
          margin: "auto",
          lineHeight: 1.8,
        }}
      >
        Smart AI-powered ride booking platform
        for fast, secure and affordable travel.
        Book rides easily and travel safely
        anytime, anywhere.
      </Typography>

      {/* CONTACT */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 5,
          flexWrap: "wrap",
          mt: 4,
          color: "#cbd5e1",
        }}
      >

        <Typography>
          📍 Coimbatore
        </Typography>

        <Typography>
          📞 +91 9876543210
        </Typography>

        <Typography>
          📧 support@ridego.com
        </Typography>

      </Box>

      {/* COPYRIGHT */}
      <Typography
        align="center"
        sx={{
          mt: 4,
          pt: 3,
          borderTop:
            "1px solid rgba(255,255,255,0.2)",
          color: "#94a3b8",
          fontSize: "14px",
        }}
      >
        © 2026 RideGo | All Rights Reserved
      </Typography>

    </Box>

  );
};

export default Footer;