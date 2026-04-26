import { Typography, Box } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";

const RiderDash = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getLogin = async () => {
      try {
        const res = await axios.get("http://localhost:5000/getdetails");

        console.log("API DATA:", res.data); // ✅ correct log
        setUser(res.data);

      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    getLogin();
  }, []);

  // 🔥 track updated state
  useEffect(() => {
    console.log("UPDATED USER:", user);
  }, [user]);

  return (
    <Box sx={{ padding: "20px" }}>
      <Typography variant="h5" style={{textAlign:'center'}}>
  Welcome, {user?.name || user?.email || "Loading..."}
</Typography>
    </Box>
  );
};

export default RiderDash;