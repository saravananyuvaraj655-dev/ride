import {
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import emailjs from "@emailjs/browser";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",});
    
 const router=useRouter();
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // 
   console.log(data);
    try {
     const res = await axios.post(
  "https://ride-2.onrender.com/login",
  data
);

const generatedOtp = Math.floor(
  100000 + Math.random() * 900000
).toString();

await emailjs.send(
  "service_pyqcr86",
  "template_jiy18ii",
  {
    name: res.data.user.name,
    to_email: data.email,
    otp: generatedOtp,
  },
  "PZed1VilrkgS__917"
);

localStorage.setItem(
  "loginOtp",
  generatedOtp
);

localStorage.setItem(
  "loginUser",
  JSON.stringify(res.data.user)
);

alert("OTP sent successfully ✅");

router.push("/verifyloginotp");} catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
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
      padding: 2,
    }}
  >
    <Card
      sx={{
        width: 420,
        borderRadius: 5,
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        p: 2,
      }}
    >
      <CardContent>
        <Typography
          align="center"
          sx={{
            color: "#fff",
            fontWeight: "bold",
            fontSize: "2rem",
            mb: 1,
          }}
        >
          RideNova
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "rgba(255,255,255,0.8)",
            mb: 3,
          }}
        >
          Smart AI Ride Booking Platform
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email Address"
            name="email"
            type="email"
            fullWidth
            value={data.email}
            onChange={handleChange}
            margin="normal"
            required
            InputLabelProps={{
              style: { color: "#ffffff" },
            }}
            InputProps={{
              style: { color: "#ffffff" },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.4)",
                },
                "&:hover fieldset": {
                  borderColor: "#60a5fa",
                },
              },
            }}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            value={data.password}
            onChange={handleChange}
            margin="normal"
            required
            InputLabelProps={{
              style: { color: "#ffffff" },
            }}
            InputProps={{
              style: { color: "#ffffff" },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.4)",
                },
                "&:hover fieldset": {
                  borderColor: "#60a5fa",
                },
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              fontSize: "16px",
              background:
                "linear-gradient(90deg,#2563eb,#3b82f6)",
            }}
          >
            Login
          </Button>

          <Typography
            align="center"
            sx={{
              mt: 3,
              color: "#ffffff",
            }}
          >
            New to RideNode?{" "}
            <span
              onClick={() => router.push("/signup")}
              style={{
                color: "#60a5fa",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Create Account
            </span>
          </Typography>
        </form>
      </CardContent>
    </Card>
  </Box>
);
};

export default Login;