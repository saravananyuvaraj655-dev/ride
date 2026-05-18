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
  InputAdornment,
  Button
} from "@mui/material";


import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const RiderTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
const router=useRouter();
  // 🔥 Fetch Riders
  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5001/getriders");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, []);

  function move(){
    router.push("/driverdash");
  }
  // 🔥 Search Filter
 const filteredUsers = users.filter((user) => {
  const keyword = search.toLowerCase().trim();

  const data =
    `${user.customId || ""} ${user.name || ""} ${user.email || ""} ${user.phone || ""}`
      .toLowerCase();

  return data.includes(keyword);
});

  return (
    <Box sx={{ padding: 4 }}>

      {/* Title */}
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        Rider Details
      </Typography>

      {/* Search Box */}
      <TextField
        fullWidth
        placeholder="Search by ID, Name, Email, Phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
             
            </InputAdornment>
          ),
        }}
      />

      {/* Table */}
      <TableContainer component={Paper} elevation={5}>
        <Table>

          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                ID
              </TableCell>

              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Name
              </TableCell>

              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Email
              </TableCell>

              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Phone
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <TableRow
                  key={index}
                  hover
                >
                  <TableCell>{user.customId}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No Riders Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>

        </Table>
      </TableContainer>
  <Button variant="contained"  onClick={move}></Button>
    </Box>
  );
};

export default RiderTable;