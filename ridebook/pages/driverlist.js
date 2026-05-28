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
        const res = await axios.get("http://localhost:5001/getdrivers");
        setDrivers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    getDrivers();
  }, []);

function move(){
  router.push("/driverdash");
}
  const filteredDrivers = drivers.filter((driver) => {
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
    <Box sx={{ p: 4 }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Driver Details </Typography>

      <TextField
        fullWidth
        placeholder="Search Driver..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper} elevation={5}>
        <Table>

          <TableHead>
            <TableRow sx={{ backgroundColor: "#2e7d32" }}>
              <TableCell sx={{ color: "white" }}>ID</TableCell>
              <TableCell sx={{ color: "white" }}>Name</TableCell>
              <TableCell sx={{ color: "white" }}>Email</TableCell>
              <TableCell sx={{ color: "white" }}>Phone</TableCell>
              <TableCell sx={{ color: "white" }}>Vehicle</TableCell>
              <TableCell sx={{ color: "white" }}>License</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredDrivers.length > 0 ? (
              filteredDrivers.map((driver, index) => (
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
<Button variant='contained' onclick={move}>Back to home</Button>
    </Box>
    
  );
};

export default DriverList;