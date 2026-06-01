import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
} from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const VerifyOtp = () => {
  const router = useRouter();

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(300);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const verifyOtp = async () => {
    const storedOtp =
      localStorage.getItem("signupOtp");

    const userData = JSON.parse(
      localStorage.getItem("signupData")
    );
console.log("Stored OTP:", storedOtp);
console.log("Entered OTP:", otp);
console.log("User Data:", userData);

if (!userData) {
  alert("Account not found ❌");
  return;
}
    if (otp !== storedOtp) {
      alert("Invalid OTP ❌");
      return;
    }

    try {
      const res = await axios.post(
        "https://ride-2.onrender.com/signup",
        userData
      );

      alert(
        res.data.message ||
          "Signup Successful ✅"
      );

      localStorage.removeItem(
        "signupOtp"
      );

      localStorage.removeItem(
        "signupData"
      );

      if (userData.role === "driver") {
        router.push("/driverdash");
      } else {
        router.push("/riderdash");
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Signup Failed ❌"
      );
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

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
          width: 420,
          p: 3,
          borderRadius: 5,
          backdropFilter: "blur(20px)",
          background:
            "rgba(255,255,255,0.12)",
        }}
      >
        <CardContent>
          <Typography
            align="center"
            fontSize="30px"
            fontWeight="bold"
            color="white"
          >
            Verify OTP
          </Typography>

          <Typography
            align="center"
            sx={{
              color:
                "rgba(255,255,255,0.8)",
              mb: 3,
            }}
          >
            Enter the OTP sent to your
            email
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

          <Typography
            align="center"
            sx={{
              mt: 2,
              color: "white",
            }}
          >
            OTP expires in:
            {minutes}:
            {seconds
              .toString()
              .padStart(2, "0")}
          </Typography>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={verifyOtp}
          >
            Verify OTP
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default VerifyOtp;