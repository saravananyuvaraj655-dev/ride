import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Box,
  Typography,
  Avatar,
  Paper,
  Divider,
} from "@mui/material";

const Profile = () => {

  const [user, setUser] =
    useState(null);

  // 🔥 Fetch Profile
  useEffect(() => {

    const getProfile = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5001/getprofile"
        );

        console.log(res.data);

        setUser(res.data);

      } catch (err) {

        console.log(err);

      }
    };

    getProfile();

  }, []);

  return (

    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #eef2f3, #dfe9f3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >

      <Paper
        elevation={10}
        sx={{
          width: "450px",
          borderRadius: "25px",
          p: 5,
          textAlign: "center",
        }}
      >

        {/* PROFILE IMAGE */}
        <Avatar
          sx={{
            width: 120,
            height: 120,
            margin: "auto",
            fontSize: "45px",
            bgcolor: "#1976d2",
          }}
        >
          {user?.name?.charAt(0)}
        </Avatar>

        {/* NAME */}
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ mt: 3 }}
        >
          {user?.name}
        </Typography>

        {/* ROLE */}
        <Typography
          sx={{
            color: "gray",
            mt: 1,
            fontSize: "18px",
          }}
        >
          {user?.role}
        </Typography>

        <Divider sx={{ my: 4 }} />

        {/* DETAILS */}
        <Box
          sx={{
            textAlign: "left",
          }}
        >

          <Typography
            sx={styles.detail}
          >
            👤 ID :
            <b> {user?.customId}</b>
          </Typography>

          <Typography
            sx={styles.detail}
          >
            📧 Email :
            <b> {user?.email}</b>
          </Typography>

          <Typography
            sx={styles.detail}
          >
            📱 Phone :
            <b> {user?.phone}</b>
          </Typography>

          <Typography
            sx={styles.detail}
          >
            🚖 Role :
            <b> {user?.role}</b>
          </Typography>

        </Box>

      </Paper>

    </Box>
  );
};

const styles = {

  detail: {
    fontSize: "18px",
    mt: 3,
    color: "#333",
  },

};

export default Profile;