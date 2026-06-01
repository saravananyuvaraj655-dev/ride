import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/router";

export default function VerifyLoginOtp() {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const verifyOtp = () => {
    const storedOtp =
      localStorage.getItem("loginOtp");

    const user = JSON.parse(
      localStorage.getItem("loginUser")
    );

    if (otp !== storedOtp) {
      alert("Invalid OTP ❌");
      return;
    }

    alert("Login Successful ✅");

    localStorage.removeItem("loginOtp");

    if (user.role === "customer") {
      router.push("/riderdash");
    } else if (user.role === "driver") {
      router.push("/driverdash");
    } else {
      router.push("/admin");
    }
  };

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
      <Card
        sx={{
          width: 400,
          p: 3,
          borderRadius: 4,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
          >
            Login OTP
          </Typography>

          <TextField
            fullWidth
            label="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value)
            }
            margin="normal"
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            onClick={verifyOtp}
          >
            Verify OTP
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}