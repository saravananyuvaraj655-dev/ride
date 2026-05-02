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

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
 const router=useRouter();
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // 
   console.log(data);
    try {
      const res = await axios.post("http://localhost:5001/login", data);

      alert(res.data.message || "Login successful ✅");
      console.log(res.data.user.role);
      if(res.data.user.role=="customer"){
        router.push("/riderdash");
      }
      else if(res.data.user.role=="driver"){
    router.push("/driverdash")}
    else{
        router.push("/admin");
    }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <Card sx={{ width: 350, padding: 3, borderRadius: 3 }}>
        <CardContent>

          <Typography align="center" variant="h5" fontWeight="bold">
            🔐 Sign In
          </Typography>

          <form onSubmit={handleSubmit}>

            <TextField
              label="Email"
              name="email"                // 🔥 REQUIRED
              type="email"
              fullWidth
              value={data.email}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              label="Password"
              name="password"            // 🔥 REQUIRED
              type="password"
              fullWidth
              value={data.password}
              onChange={handleChange}
              margin="normal"
              required
            />

            <Button
              type="submit"              // 🔥 IMPORTANT
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
            >
              Login
            </Button>

          </form>

        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;