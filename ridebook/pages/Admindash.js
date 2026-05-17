import {Button,Typography,Box,Table,TableBody,
  TableCell,TableContainer,TableHead, TableRow,Paper,
  TextField,} from "@mui/material";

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

  // 🔥 Get Counts
  useEffect(() => {

    const getRider = async () => {
      try {

        const res = await axios.get(
          "http://localhost:5001/getrider"
        );

        setRider(res.data.totalRiders);
        setDriver(res.data.totalDrivers);

      } catch (err) {
        console.error(err);
      }
    };

    getRider();

  }, []);

  useEffect(() => {

    const getRequest = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5001/getdriverrequest"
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
      "http://localhost:5001/postoffer",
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
      `http://localhost:5001/approvedriver/${item._id}`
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
      `http://localhost:5001/rejectdriver/${id}`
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
    <Box sx={{ p: 4 }}>

      {/* Heading */}
      <Typography
        align="center"
        variant="h4"
        fontWeight="bold"
      >
        Welcome Admin
      </Typography>

      {/* Cards */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 5,
          mt: 5,
        }}
      >

        <Button
          variant="contained"
          color="error"
          sx={{
            width: 150,
            height: 150,
            borderRadius: 5,
            fontSize: 22,
          }}
        >
          Riders
          <br />
          {rider}
        </Button>

        <Button
          variant="contained"
          sx={{
            width: 150,
            height: 150,
            borderRadius: 5,
            fontSize: 22,
          }}
        >
          Drivers
          <br />
          {driver}
        </Button>

      </Box>

      {/* Table Heading */}
      <Typography
        variant="h5"
        sx={{
          mt: 6,
          mb: 3,
          fontWeight: "bold",
        }}
      >
        Recent Driver Requests
      </Typography>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>

              <TableCell><b>ID</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Vehicle</b></TableCell>
              <TableCell><b>License</b></TableCell>
              <TableCell><b>requestTime</b></TableCell>
              <TableCell><b>Action</b></TableCell>

            </TableRow>
          </TableHead>

          <TableBody>

            {request.map((item) => (

              <TableRow key={item._id}>

                <TableCell>{item.customId}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.vehicle}</TableCell>
                <TableCell>{item.lic}</TableCell>
                <TableCell>{item.requestTime}</TableCell>

                <TableCell>

                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => approveDriver(item)}
                  >
                    Accept
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    sx={{ ml: 2 }}
                    onClick={() => rejectDriver(item._id)}
                  >
                    Reject
                  </Button>

                </TableCell>

              </TableRow>
            ))}

          </TableBody>

        </Table>
      </TableContainer>

<Box
  sx={{
    mt: 6,
    p: 3,
    border: "1px solid #ddd",
    borderRadius: 3,
  }}
>

  <Typography variant="h5" fontWeight="bold">
    Post Event / Offer
  </Typography>

  <TextField
    label="Offer Title"
    fullWidth
    sx={{ mt: 2 }}
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <TextField
    label="Description"
    fullWidth
    multiline
    rows={4}
    sx={{ mt: 2 }}
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <Button
    variant="contained"
    sx={{ mt: 2 }}
    onClick={postOffer}
  >
    Post Offer
  </Button>

</Box>
<Footer/>
    </Box>
  );
};

export default AdminDash;