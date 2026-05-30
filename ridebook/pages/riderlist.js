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
  Button,
  CircularProgress,
} from "@mui/material";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const RiderTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(
          "https://ride-2.onrender.com/getriders"
        );

        setUsers(
          Array.isArray(res.data)
            ? res.data
            : []
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  function move() {
    router.push("/driverdash");
  }

  const filteredUsers = users.filter((user) => {
    const keyword = search.toLowerCase().trim();

    const data =
      `${user.customId || ""} 
       ${user.name || ""} 
       ${user.email || ""} 
       ${user.phone || ""}`
        .toLowerCase();

    return data.includes(keyword);
  });

  if (loading) {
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
        <CircularProgress />
      </Box>
    );
  }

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
          mb: 4,
        }}
      >
        🚕 RideNova Rider Management
      </Typography>

      {/* Statistics */}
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
            flex: 1,
            p: 2,
            borderRadius: 3,
            background:
              "linear-gradient(135deg,#2563eb,#3b82f6)",
            color: "white",
          }}
        >
          <Typography variant="h6">
            Total Riders
          </Typography>

          <Typography variant="h4">
            {users.length}
          </Typography>
        </Paper>

        <Paper
          sx={{
            flex: 1,
            p: 2,
            borderRadius: 3,
            background:
              "linear-gradient(135deg,#16a34a,#22c55e)",
            color: "white",
          }}
        >
          <Typography variant="h6">
            Search Results
          </Typography>

          <Typography variant="h4">
            {filteredUsers.length}
          </Typography>
        </Paper>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search by ID, Name, Email, Phone..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        sx={{
          mb: 3,
          bgcolor: "white",
          borderRadius: 2,
        }}
      />

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.25)",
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
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Rider ID
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Name
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Email
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Phone
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(
                (user, index) => (
                  <TableRow
                    key={index}
                    hover
                  >
                    <TableCell>
                      {user.customId}
                    </TableCell>

                    <TableCell>
                      {user.name || "N/A"}
                    </TableCell>

                    <TableCell>
                      {user.email}
                    </TableCell>

                    <TableCell>
                      {user.phone}
                    </TableCell>
                  </TableRow>
                )
              )
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                >
                  No Riders Found 🚫
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer Card */}
      <Paper
        sx={{
          mt: 3,
          p: 2,
          borderRadius: 3,
          textAlign: "center",
          background:
            "rgba(255,255,255,0.12)",
          color: "white",
        }}
      >
        🚀 RideNova Rider Analytics Dashboard
      </Paper>

      <Button
        fullWidth
        variant="contained"
        onClick={move}
        sx={{
          mt: 3,
          py: 1.5,
          borderRadius: 3,
          fontWeight: "bold",
          background:
            "linear-gradient(90deg,#2563eb,#3b82f6)",
        }}
      >
        Back To Dashboard
      </Button>
    </Box>
  );
};

export default RiderTable;