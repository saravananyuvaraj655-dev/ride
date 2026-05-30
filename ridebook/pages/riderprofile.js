import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Typography,
  Avatar,
  Paper,
  Divider,
  Grid,
  Button,
  CircularProgress,
} from "@mui/material";

import { useRouter } from "next/router";

const Profile = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await axios.get(
          "https://ride-2.onrender.com/getriderprofile"
        );

        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    getProfile();
  }, []);

  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: "700px",
          borderRadius: "30px",
          p: 5,
          background:
            "rgba(255,255,255,0.12)",
          backdropFilter: "blur(20px)",
          border:
            "1px solid rgba(255,255,255,0.15)",
          color: "white",
        }}
      >
        {/* Header */}
        <Box textAlign="center">
          <Avatar
            sx={{
              width: 130,
              height: 130,
              margin: "auto",
              fontSize: "50px",
              fontWeight: "bold",
              background:
                "linear-gradient(135deg,#2563eb,#3b82f6)",
            }}
          >
            {user?.name?.charAt(0)}
          </Avatar>

          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ mt: 3 }}
          >
            {user?.name}
          </Typography>

          <Typography
            sx={{
              color: "#cbd5e1",
              mt: 1,
              fontSize: "18px",
            }}
          >
            🚕 {user?.role}
          </Typography>
        </Box>

        <Divider
          sx={{
            my: 4,
            borderColor:
              "rgba(255,255,255,0.2)",
          }}
        />

        {/* Stats */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Paper
              sx={{
                p: 2,
                textAlign: "center",
                background:
                  "rgba(255,255,255,0.1)",
                color: "white",
                borderRadius: 3,
              }}
            >
              <Typography
                variant="h5"
                fontWeight="bold"
              >
                ⭐ 4.9
              </Typography>

              <Typography>
                Rating
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={6}>
            <Paper
              sx={{
                p: 2,
                textAlign: "center",
                background:
                  "rgba(255,255,255,0.1)",
                color: "white",
                borderRadius: 3,
              }}
            >
              <Typography
                variant="h5"
                fontWeight="bold"
              >
                🎉 Gold
              </Typography>

              <Typography>
                Member
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* User Details */}
        <Box sx={{ mt: 4 }}>
          <Typography sx={styles.detail}>
            👤 User ID :
            <b> {user?.customId}</b>
          </Typography>

          <Typography sx={styles.detail}>
            📧 Email :
            <b> {user?.email}</b>
          </Typography>

          <Typography sx={styles.detail}>
            📱 Phone :
            <b> {user?.phone}</b>
          </Typography>

          <Typography sx={styles.detail}>
            🚖 Role :
            <b> {user?.role}</b>
          </Typography>
        </Box>

        {/* Quick Actions */}
       

        {/* Footer */}
        <Paper
          sx={{
            mt: 4,
            p: 2,
            textAlign: "center",
            background:
              "rgba(255,255,255,0.08)",
            color: "white",
            borderRadius: 3,
          }}
        >
           RideNova Premium Member
        </Paper>

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            py: 1.5,
            borderRadius: 3,
            fontWeight: "bold",
            background:
              "linear-gradient(90deg,#2563eb,#3b82f6)",
          }}
          onClick={() =>
            router.push("/riderdash")
          }
        >
          Back To Dashboard
        </Button>
      </Paper>
    </Box>
  );
};

const styles = {
  detail: {
    fontSize: "18px",
    marginTop: "18px",
    color: "#f8fafc",
  },
};

export default Profile;