import {
  Button,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu.js";
import { useRouter } from "next/router";
import axios from "axios";
import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Footer from "./components/Footer";
const AdminDash = () => {

  const [rider, setRider] = useState(0);
  const [driver, setDriver] = useState(0);
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
  const [request, setRequest] = useState([]);
const [open, setOpen] = useState(false);

const router = useRouter();

const toggleDrawer = (newOpen) => () => {
  setOpen(newOpen);
};
  // 🔥 Get Counts
  useEffect(() => {

    const getRider = async () => {
      try {

        const res = await axios.get(
          "https://ride-2.onrender.com/getrider"
        );

        setRider(res.data.totalRiders);
        setDriver(res.data.totalDrivers);

      } catch (err) {
        console.error(err);
      }
    };

    getRider();

  }, []);

  const DrawerList = (

  <Box
    sx={{
      width: 250,
    }}
    role="presentation"
    onClick={toggleDrawer(false)}
  >

    <Typography
      variant="h5"
      fontWeight="bold"
      sx={{
        textAlign: "center",
        mt: 3,
        mb: 3,
      }}
    >
      🚖 RideGo
    </Typography>

    <List>

      <ListItem disablePadding>

        <ListItemButton
          onClick={() =>
            router.push("/Admindash")
          }
        >
          <ListItemText
            primary="Home"
          />
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton
          onClick={() =>
            router.push("/riderlist")
          }
        >
          <ListItemText
            primary="Rider List"
          />
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>

        <ListItemButton
          onClick={() =>
            router.push("/driverlist")
          }
        >
          <ListItemText
            primary="Driver List"
          />
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton  onClick={() =>
            router.push("/ongoingrides")
          }>

          <ListItemText
            primary="Ride Requests"
          />

        </ListItemButton>
      </ListItem>
    </List>

  </Box>
);

  useEffect(() => {

    const getRequest = async () => {

      try {

        const res = await axios.get(
          "https://ride-2.onrender.com/getdriverrequest"
        );

        setRequest(res.data.request);

      } catch (err) {
        console.error(err);
      }
    };

    getRequest();

  }, []);

  const postOffer = async () => {

  try {

    const res = await axios.post(
      "https://ride-2.onrender.com/postoffer",
      {
        title,
        description,
      }
    );

    alert(res.data.message);

    setTitle("");
    setDescription("");

  } catch (err) {

    console.log(err);

  }
};

  const approveDriver = async (item) => {

  try {

    await axios.post(
      `https://ride-2.onrender.com/approvedriver/${item._id}`
    );

  await emailjs.send(
  "service_v3kqjqe",
  "template_viwmsf8",
  {
    to_email: item.email,
    message:
      "Congratulations! Your request has been approved. You are now a Driver 🚗",
  },
  "d6EJWrpowS2zmRQd7"
);
    alert("Driver Approved & Email Sent ✅");
    // Remove from UI instantly
    setRequest((prev) =>
      prev.filter((req) => req._id !== item._id)
    );
  } catch (err) {
    console.log(err);
    alert("Something went wrong ❌");
  }
};
  // 🔥 Reject
 const rejectDriver = async (id) => {
  try {
    await axios.post(
      `https://ride-2.onrender.com/rejectdriver/${id}`
    );
    alert("Request Rejected ❌");
    // 🔥 Remove instantly from UI
    setRequest((prev) =>
      prev.filter((req) => req._id !== id)
    );
  } catch (err) {
    console.error(err);
  }
};
  return (
  <Box
    sx={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
      p: 4,
    }}
  >
    {/* TOP BAR */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        mb: 3,
      }}
    >
      <Button onClick={toggleDrawer(true)}>
        <MenuIcon
          sx={{
            fontSize: 35,
            color: "white",
          }}
        />
      </Button>

      <Drawer
        open={open}
        onClose={toggleDrawer(false)}
      >
        {DrawerList}
      </Drawer>
    </Box>

    {/* HERO */}
    <Typography
      align="center"
      variant="h2"
      sx={{
        color: "#fff",
        fontWeight: "bold",
        textShadow:
          "0px 4px 20px rgba(0,0,0,0.8)",
      }}
    >
       Admin Dashboard
    </Typography>

    <Typography
      align="center"
      sx={{
        color: "#cbd5e1",
        mt: 1,
        mb: 5,
        fontSize: "18px",
      }}
    >
      Smart Transportation Management System
    </Typography>

    {/* STATS */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 3,
        flexWrap: "wrap",
      }}
    >
      <Paper
        sx={{
          width: 220,
          p: 3,
          borderRadius: 5,
          background:
            "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          color: "white",
          textAlign: "center",
        }}
      >
        

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          {rider}
        </Typography>

        <Typography>
          Total Riders
        </Typography>
      </Paper>

      <Paper
        sx={{
          width: 220,
          p: 3,
          borderRadius: 5,
          background:
            "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          color: "white",
          textAlign: "center",
        }}
      >
       

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          {driver}
        </Typography>

        <Typography>
          Total Drivers
        </Typography>
      </Paper>

      <Paper
        sx={{
          width: 220,
          p: 3,
          borderRadius: 5,
          background:
            "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          color: "white",
          textAlign: "center",
        }}
      >
        <Typography variant="h3">
          
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          {request.length}
        </Typography>

        <Typography>
          Pending Requests
        </Typography>
      </Paper>

      <Paper
        sx={{
          width: 220,
          p: 3,
          borderRadius: 5,
          background:
            "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          color: "white",
          textAlign: "center",
        }}
      >
        <Typography variant="h3">
          💰
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          ₹25K+
        </Typography>

        <Typography>
          Revenue
        </Typography>
      </Paper>
    </Box>

    {/* REQUESTS */}
    <Typography
      variant="h4"
      sx={{
        mt: 6,
        mb: 3,
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
        textShadow:
          "0px 4px 15px rgba(0,0,0,0.8)",
      }}
    >
      🚖 Driver Verification Requests
    </Typography>

    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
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
              ID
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
              Vehicle
            </TableCell>

            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              License
            </TableCell>

            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              Request Time
            </TableCell>

            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              Action
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {request.map((item) => (
            <TableRow key={item._id}>
              <TableCell>
                {item.customId}
              </TableCell>

              <TableCell>
                {item.email}
              </TableCell>

              <TableCell>
                {item.vehicle}
              </TableCell>

              <TableCell>
                {item.lic}
              </TableCell>

              <TableCell>
                {item.requestTime}
              </TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  color="success"
                  onClick={() =>
                    approveDriver(item)
                  }
                >
                  Approve
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  sx={{ ml: 2 }}
                  onClick={() =>
                    rejectDriver(item._id)
                  }
                >
                  Reject
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

    {/* OFFER SECTION */}
    <Box
      sx={{
        mt: 6,
        p: 4,
        borderRadius: 4,
        background:
          "rgba(255,255,255,0.15)",
        backdropFilter: "blur(20px)",
        color: "white",
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
      >
        🎁 Post Promotional Offer
      </Typography>

      <TextField
        label="Offer Title"
        fullWidth
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        sx={{
          mt: 2,
          bgcolor: "white",
          borderRadius: 2,
        }}
      />

      <TextField
        label="Description"
        fullWidth
        multiline
        rows={4}
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
        sx={{
          mt: 2,
          bgcolor: "white",
          borderRadius: 2,
        }}
      />

      <Button
        variant="contained"
        sx={{
          mt: 2,
          py: 1.5,
          px: 4,
          borderRadius: 3,
        }}
        onClick={postOffer}
      >
        Post Offer
      </Button>
    </Box>

    {/* QUICK ACTIONS */}
    <Box
      sx={{
        mt: 6,
        display: "flex",
        gap: 3,
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {[
        "👤 Riders",
        "🚖 Drivers",
        "📊 Analytics",
        "🎁 Offers",
      ].map((item, index) => (
        <Paper
          key={index}
          sx={{
            p: 3,
            width: 180,
            textAlign: "center",
            borderRadius: 4,
            background:
              "rgba(255,255,255,0.15)",
            color: "white",
            backdropFilter:
              "blur(20px)",
          }}
        >
          {item}
        </Paper>
      ))}
    </Box>

    <Footer />
  </Box>
);
};

export default AdminDash;