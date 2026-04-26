import {
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  CircularProgress
} from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const Signup = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "",
    vehicleType: "",
    license: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.password || !data.phone || !data.role) {
      alert("Please fill all required fields ❌");
      return;
    }
    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    if (data.phone.length < 10) {
      alert("Invalid phone number ❌");
      return;
    }
    if (data.role === "driver") {
      if (!data.vehicleType || !data.license) {
        alert("Driver details required ❌");
        return;
      }
    }

    // 🔥 Clean payload (remove confirmPassword)
    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone,
      role: data.role,
      vehicleType: data.vehicleType,
      license: data.license
    };

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/signup", payload);

      alert(res.data.message || "✅ Signup successful!");

      // 🔥 Reset form
      setData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        role: "",
        vehicleType: "",
        license: ""
      });

      // 🔥 Role-based redirect
      if (data.role === "driver") {
        router.push("/driverdash");
      } else {
        router.push("/riderdash");
      }

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "30px" }}>
      <Card style={{ width: "400px", padding: "20px", borderRadius: "15px" }}>
        <CardContent>

          <Typography align="center" fontSize="28px" fontWeight="bold">
            🚕 User Registration
          </Typography>

          <form onSubmit={handleSubmit}>

            <TextField
              label="Full Name"
              name="name"
              fullWidth
              value={data.name}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              label="Email Address"
              name="email"
              type="email"
              fullWidth
              value={data.email}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              label="Phone"
              name="phone"
              fullWidth
              value={data.phone}
              onChange={handleChange}
              margin="normal"
              required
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
            />

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              fullWidth
              value={data.confirmPassword}
              onChange={handleChange}
              margin="normal"
              required
            />

            {/* ROLE */}
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Role</InputLabel>
              <Select
                name="role"
                value={data.role}
                onChange={handleChange}
                label="Role"
              >
                <MenuItem value="customer">Customer</MenuItem>
                <MenuItem value="driver">Driver</MenuItem>
              </Select>
            </FormControl>

            {/* DRIVER FIELDS */}
            {data.role === "driver" && (
              <>
                <TextField
                  label="Vehicle Type"
                  name="vehicleType"
                  fullWidth
                  value={data.vehicleType}
                  onChange={handleChange}
                  margin="normal"
                  required
                />

                <TextField
                  label="Driving License Number"
                  name="license"
                  fullWidth
                  value={data.license}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
              </>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Register"}
            </Button>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;