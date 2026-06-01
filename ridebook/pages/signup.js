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
import emailjs from "@emailjs/browser";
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
    license: "" });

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
    console.log(payload);
    setLoading(true);

    try {
     const generatedOtp =
  Math.floor(
    100000 + Math.random() * 900000
  ).toString();
await emailjs.send(
  "service_pyqcr86",
  "template_jiy18ii",
  {
    name: data.name,
    to_email: data.email,
    otp: generatedOtp,
  },
  "PZed1VilrkgS__917"
);

localStorage.setItem(
  "signupOtp",
  generatedOtp
);

localStorage.setItem(
  "signupData",
  JSON.stringify(payload)
);

alert(
  "OTP sent successfully ✅"
);

router.push("/verifyotp"); } catch (err) {
  console.log(err);

  alert(
    err.text ||
    err.message ||
    "Failed to send OTP ❌"
  );
}finally {
  setLoading(false);
}
  };

 return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background:
        "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
      padding: "20px",
    }}
  >
    <Card
      sx={{
        width: 450,
        p: 3,
        borderRadius: 5,
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      }}
    >
      <CardContent>
        <Typography
          align="center"
          fontSize="32px"
          fontWeight="bold"
          color="white"
        >
          RideNode
        </Typography>

        <Typography
          align="center"
          sx={{
            mb: 2,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          Smart Mobility Platform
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
            label="Phone Number"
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

          <FormControl
            fullWidth
            margin="normal"
            required
          >
            <InputLabel>Role</InputLabel>

            <Select
              name="role"
              value={data.role}
              onChange={handleChange}
              label="Role"
            >
              <MenuItem value="customer">
                Customer
              </MenuItem>

              <MenuItem value="driver">
                Driver
              </MenuItem>
            </Select>
          </FormControl>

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
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: "bold",
              borderRadius: 3,
              fontSize: "16px",
            }}
          >
            {loading ? (
              <CircularProgress size={24} />
            ) : (
              "Create Account"
            )}
          </Button>

          <Typography
            align="center"
            sx={{
              mt: 3,
              color: "white",
            }}
          >
            Already a member?{" "}
            <span
              onClick={() =>
                router.push("/login")
              }
              style={{
                color: "#60a5fa",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Login here
            </span>
          </Typography>
        </form>
      </CardContent>
    </Card>
  </div>
);
};

export default Signup;