import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  TextField,
  Button
} from "@mui/material";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const DriverList = () => {
  const [drivers, setDrivers] = useState([]);
  const [search, setSearch] = useState("");
  const router=useRouter();
  // Fetch Drivers
  useEffect(() => {
    const getDrivers = async () => {
      try {
        const res = await axios.get("https://ride-2.onrender.com/getdrivers");
        console.log(res.data);
        setDrivers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
      }
    };

    getDrivers();
  }, []);

function move(){
  router.push("/driverdash");
}
 const filteredDrivers = (drivers || []).filter((driver) => {
    const text = search.toLowerCase();

    return (
      (driver.customId || "").toLowerCase().includes(text) ||
      (driver.name || "").toLowerCase().includes(text) ||
      (driver.email || "").toLowerCase().includes(text) ||
      (driver.vehicleType || "").toLowerCase().includes(text) ||
      (driver.license || "").toLowerCase().includes(text) ||
      String(driver.phone || "").includes(search)
    );
  });

  return (
  <Box
  sx={{
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
    p: 4,
  }}
>

      <Typography
  variant="h3"
  align="center"
  sx={{
    color: "white",
    fontWeight: "bold",
    mb: 3,
  }}
>
  🚕 RideNova Driver Management
</Typography>
<Box
  sx={{
    display: "flex",
    gap: 2,
    mb: 3,
    flexWrap: "wrap",
  }}
>
  <Paper
    sx={{
      p: 2,
      flex: 1,
      background:
        "linear-gradient(135deg,#2563eb,#3b82f6)",
      color: "white",
      borderRadius: 3,
    }}
  >
    <Typography variant="h6">
      Total Drivers
    </Typography>
    <Typography variant="h4">
      {drivers.length}
    </Typography>
  </Paper>

  <Paper
    sx={{
      p: 2,
      flex: 1,
      background:
        "linear-gradient(135deg,#16a34a,#22c55e)",
      color: "white",
      borderRadius: 3,
    }}
  >
    <Typography variant="h6">
      Search Results
    </Typography>
    <Typography variant="h4">
      {filteredDrivers.length}
    </Typography>
  </Paper>
</Box>
      <TextField
        fullWidth
        placeholder="Search Driver..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

     <TableContainer
  component={Paper}
  sx={{
    borderRadius: 4,
    overflow: "hidden",
    backdropFilter: "blur(20px)",
  }}
>
        <Table>

          <TableHead>
           <TableRow
  sx={{
    background:
      "linear-gradient(90deg,#2563eb,#3b82f6)",
  }}
>
              <TableCell sx={{ color: "white" }}>ID</TableCell>
              <TableCell sx={{ color: "white" }}>Name</TableCell>
              <TableCell sx={{ color: "white" }}>Email</TableCell>
              <TableCell sx={{ color: "white" }}>Phone</TableCell>
              <TableCell sx={{ color: "white" }}>Vehicle</TableCell>
              <TableCell sx={{ color: "white" }}>License</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {drivers.length > 0 ? (
              drivers.map((driver, index) => (
                <TableRow key={index} hover>
                  <TableCell>{driver.customId}</TableCell>
                  <TableCell>{driver.name}</TableCell>
                  <TableCell>{driver.email}</TableCell>
                  <TableCell>{driver.phone}</TableCell>
                  <TableCell>{driver.vehicleType}</TableCell>
                  <TableCell>{driver.license}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No Drivers Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>

        </Table>
      </TableContainer>
<Button
  variant="contained"
  fullWidth
  sx={{
    mt: 3,
    py: 1.5,
    borderRadius: 3,
    fontWeight: "bold",
    background:
      "linear-gradient(90deg,#2563eb,#3b82f6)",
  }}
  onClick={move}
>
  Back to Dashboard
</Button>
    </Box>
    
  );
};

export default DriverList;