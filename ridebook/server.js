const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// ================== MIDDLEWARE ==================
app.use(express.json());
app.use(cors());

// ================== DB CONNECTION ==================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
  })
  .catch((err) => {
    console.log("❌ DB Error:", err);
  });

const userSchema = new mongoose.Schema({
  customId:String,
  name: String,
  email: String,
  password: String,
  phone: Number,
  role: String,
});
const User = mongoose.model("User", userSchema);

const riderSchema = new mongoose.Schema({
   customId:String,
  email: String,
  phone: Number,
});
const Rider = mongoose.model("Rider", riderSchema);

const driverSchema = new mongoose.Schema({
  customId: String,
  email: String,
  phone: Number,
  vehicleType: String,
  license: String,
  ride: { type: Number, default: 0,},
  earnings: { type: Number, default: 0,},
});
const Driver = mongoose.model("Driver", driverSchema);

const driverRequestSchema = new mongoose.Schema({
  customId: { type: String,required: true,},
  email: {   type: String,   required: true, },
  vehicle: { type: String, required: true,},
  lic: {   type: String, required: true,},
   status: { type: String, default: "pending",},
  requestTime: { type: Date,default: Date.now,},
});
const Driverrequest = mongoose.model("Driverrequest", driverRequestSchema);

const rideLocationSchema = new mongoose.Schema({
  pickup: String,
  drop: String,
  pickupLat: Number,
  pickupLng: Number,
  dropLat: Number,
  dropLng: Number,
  vehicle: String,
  time: {  type: Date, default: Date.now,},
});
const RideLocation = mongoose.model("RideLocation",rideLocationSchema);

const ridedeatilsschema = new mongoose.Schema({
  rideId:String,
  customId: String,
  name:String,
  phone: Number,
  pickup: String,
  drop: String,
  vehicle: String,
  price: Number,
  distance: Number,
  status:{ type: String, default: 'Pending',},
  time: { type: Date,default: Date.now,},
});
const RideDetails=mongoose.model("RideDetails",ridedeatilsschema);

const ongoingride =
  new mongoose.Schema({
    rideId: String,
    riderId: String,
    driverId: String,
    driverName: String,
    driverPhone: Number,
    vehicleType: String,
    pickup: String,
    drop: String,
    status: { type: String, default: "Not Completed",},
});
const OngoingRide=mongoose.model("OngoingRide",ongoingride);

const driverLoginLogschema=new mongoose.Schema({
  driverId:String,
  email:String,
  phone:Number
})
const driverLoginLog=mongoose.model("driverLoginLog",driverLoginLogschema);

const offerSchema = new mongoose.Schema({
  title: String,
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Offer = mongoose.model("Offer", offerSchema);

const completeRideSchema = new mongoose.Schema({
  rideId: { type: String, required: true, },
  riderId: {  type: String, required: true,},
  driverId: { type: String, required: true,},
  pickup: String,
  drop: String,
  earnings: {  type: Number, default: 0,},
  time: {   type: Date,  default: Date.now,},
});
const Complete = mongoose.model(  "Complete",  completeRideSchema);

const loginlog=new mongoose.Schema({
    customId:String,
  email: String,
  role: String,
})
const LoginLog=mongoose.model("LoginLog",loginlog);

const commonloginlog=new mongoose.Schema({
    customId:String,
  email: String,
  role: String,
})
const CommonLoginLog=mongoose.model("CommonLoginLog",commonloginlog);


const generateId = (role) => {
  const prefix = role === "driver" ? "DRIVER" : "RIDER";

  const random = Math.random().toString(36).substring(2, 8).toUpperCase();

  return `${prefix}-${random}`;
};

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, role, vehicleType, license } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists ❌" });
    }

    const customId = generateId(role);

    const newUser = await User.create({
      customId:customId,
      name,
      email,
      password,
      phone,
      role,
    });
    console.log(customId);
     await CommonLoginLog.create({
      customId:customId,
        email,
        role:role})
    // 🔥 Save role-based
    if (role === "customer") {
      await Rider.create({  customId,   email,  phone,}); 
    await LoginLog.create({customId,  email,role})}

    if (role === "driver") {
      await Driver.create({ customId,  email, phone, vehicleType, license,});
    await driverLoginLog.create({driverId:customId,email,phone})}


    res.json({
      message: "Signup successful ✅",
      userId: customId,
    });

  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ message: "Signup failed ❌" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("BODY:", req.body); // ✅ now works

    const user = await User.findOne({ email });
  console.log(user);
    if (!user) {
      return res.status(400).json({ message: "User not found ❌" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password ❌" });
    }
    await CommonLoginLog.create({
      customId:user.customId,
        email,
        role:user.role
    })
    if(user.role=="driver"){
      await driverLoginLog.create({
        driverId:user.customId,
        email,
        phone:user.phone,
      })
    }else{
    await LoginLog.create({
        customId:user.customId,
        email,
        role:user.role
      });}
    res.json({
      message: "Login successful ✅",
      user: {
        id: user.customId,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Login failed ❌" });
  }
});

app.get("/getprofile", async (req, res) => {

  try {

    // 🔥 Latest Login
    const login =
      await driverLoginLog.findOne()
      .sort({ _id: -1 });
console.log(login);
    if (!login) {
      return res.json({
        message: "No Login Found",
      });
    }
    // 🔥 Find User Details
    const user =
      await User.findOne({
        customId: login.driverId,
      });

    if (!user) {

      return res.json({
        message: "User Not Found",
      });

    }

    res.json(user);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });

  }
});

app.get("/getriderprofile", async (req, res) => {

  try {

    // 🔥 Latest Login
    const login =
      await LoginLog.findOne()
      .sort({ _id: -1 });
console.log(login);
    if (!login) {
      return res.json({
        message: "No Login Found",
      });
    }
    // 🔥 Find User Details
    const user =
      await User.findOne({
        customId: login.customId,
      });

    if (!user) {

      return res.json({
        message: "User Not Found",
      });

    }

    res.json(user);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });

  }
});

app.get("/getdetails",async(req,res)=>{
  const details = await LoginLog.findOne().sort({ _id: -1 });
  const login=await User.findOne({customId:details.customId});
  res.json(login);
})

app.get("/getdriver",async(req,res)=>{
const det=await driverLoginLog.findOne().sort({_id:-1});
const driver=await Driver.findOne({customId:det.customId});
res.json(driver);  
})

app.get("/getongoingride/:rideId", async (req, res) => {
    try {
      const ride = await OngoingRide.findOne({rideId:req.params.rideId, });
      const det=await User.findOne({customId:ride.riderId});
      console.log(det);
     res.json({
  ride, riderName: det.name,phone:det.phone});
    } catch (err) {
      console.log(err);
      res.status(500).json({
        message: "Server Error",
      });
    }
});



app.post("/completeride", async (req, res) => {
  try {
    const { rideId } = req.body;
    const ride = await OngoingRide.findOne({ rideId: rideId, });
    if (!ride) {
      return res.status(404).json({
        message: "Ride not found",
      });
    }
    const rideDetails = await RideDetails.findOne({ rideId: rideId, });
    const driver = await Driver.findOne({ customId: ride.driverId, });
    if (driver) {
      driver.ride += 1;
      driver.earnings += rideDetails.price;
      await driver.save();
    }
    ride.status = "completed";
    await ride.save();
    await Complete.create({
      rideId:rideId,
      riderId:ride.riderId,
      driverId:ride.driverId,
      pickup:ride.pickup,
      drop:ride.drop,
      earnings:rideDetails.price
    })
    res.json({
      message: "Ride Completed ✅",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.get("/gethistory",async(req,res)=>{
  const driver=await driverLoginLog.findOne().sort({_id:-1});
  const details=await Complete.findOne({driverId:driver});
  return res.json(details);
})
app.post("/driverrequest", async (req, res) => {
  try {
    const { vehicle, lic } = req.body;

    const details = await LoginLog.findOne().sort({ _id: -1 });

    const request = await Driverrequest.create({
      customId: details.customId,
      email: details.email,
      vehicle,
      lic,
    });

    res.json({
      message: "Driver request submitted successfully",
      data: request,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Request failed",
    });
  }
});

app.get("/getrider", async (req, res) => {
  try {
    const rider = await Rider.find();
    const driver = await Driver.find();
    res.json({
      totalRiders: rider.length,
      totalDrivers: driver.length,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

app.get("/getriders", async(req,res)=>{
 const details=await User.find({role:'customer'});

 res.json(details);
});

app.get("/getdrivers", async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching drivers" });
  }
});

app.get("/getdriverrequest", async (req, res) => {

  try {

    // 🔥 ONLY PENDING REQUESTS
    const request = await Driverrequest.find({
      status: "pending",
    });

    res.json({
      request,
    });

  } catch (err) {

    res.status(500).json({
      message: "Error fetching requests",
    });

  }
});
app.post("/approvedriver/:id", async (req, res) => {

  try {

    // 🔥 Find request
    const request = await Driverrequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    // 🔥 Find user
    const user = await User.findOne({
      customId: request.customId,
    });
   console.log(user);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
     user.role = "driver";

    await user.save();
     console.log(user);
    // 🔥 Check existing driver
    const existingDriver = await Driver.findOne({
      customId: user.customId,
    });

    if (existingDriver) {
      return res.status(400).json({
        message: "Driver already exists",
      });
    }

    // 🔥 Create driver
    await Driver.create({
      customId: user.customId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      vehicleType: request.vehicle,
      license: request.lic,
    });
    await Rider.deleteOne({
      customId: user.customId,
    });

    // 🔥 Remove request completely
    await Driverrequest.deleteOne({
      _id: request._id,
    });

    res.json({
      message: "Driver approved successfully ✅",
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Approval failed ❌",
    });

  }
});

app.post("/rejectdriver/:id", async (req, res) => {
  try {

    await Driverrequest.findByIdAndDelete(req.params.id);

    res.json({
      message: "Driver request rejected ❌",
    });

  } catch (err) {

    res.status(500).json({
      message: "Reject failed",
    });

  }
});

app.post("/rejectride", async (req, res) => {
  try {
    const { rideId } = req.body;

    const ride = await RideDetails.findOne({
      rideId: rideId,
    });
    if (!ride) {
      return res.status(404).json({
        message: "Ride not found",
      });
    }
    ride.status = "rejected";
    await ride.save();
    res.json({
      message: "Ride Rejected ❌",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
}); 

app.post("/saveride", async (req, res) => {
  try {
    await RideLocation.create(req.body);
    res.json({
      message: "Ride saved successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Save failed",
    });
  }
});
const generateRideId = () => {

  const random = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  return `RIDE-${random}`;
};

app.post("/ridebook", async (req, res) => {
  try {
    const {
      distance,
      vehicle,
      price
    } = req.body;
    // 🔥 Latest Logged User
    const details = await LoginLog
      .findOne()
      .sort({ _id: -1 });
    // 🔥 Find Rider
    const rider = await User.findOne({
      customId: details.customId
    });

    // 🔥 Latest Ride Location
    const ridedetails = await RideLocation
      .findOne()
      .sort({ _id: -1 });
   const rideId = generateRideId();
    // 🔥 Save Ride
    await RideDetails.create({
      rideId,
      customId: rider.customId,
      name: rider.name,
      phone: rider.phone,
      pickup: ridedetails.pickup,
      drop: ridedetails.drop,
      vehicle: vehicle,
      price: price,
      distance: distance,
    });
    console.log(rideId);
   return res.json({
  message: "Ride Booked Successfully ✅",
  rideId: rideId,
});
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Ride Booking Failed ❌",
    });
  }
});

app.get("/getriderequest",async(req,res)=>{
 const rides=await RideDetails.find({status:'Pending'});
 return res.json(rides);
})

app.get("/checkride/:rideId", async (req, res) => {
  try {
    const ride = await RideDetails.findOne({
      rideId: req.params.rideId,
    });
    if (!ride) {
     console.log("ride not found");
      return res.status(404).json({
        message: "Ride not found",
      });

    }

    // 🔥 If accepted
    if (ride.status === "approved") {

      const ongoing = await OngoingRide.find({ rideId: ride.rideId, });
      const driver = await Driver.findOne({  customId: ongoing.driverId,});
      console.log(driver)
      return res.json({
        success: true,
       captain:ongoing[0].driverName,
       status:"accepted",
       phone:ongoing[0].driverPhone,      
       pickup:ongoing[0].pickup,
       drop:ongoing[0].drop,});}
    // 🔥 Still pending
    res.json({

      success: true,

      status: "pending",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server error",
    });

  }
});


app.post("/Acceptride", async (req, res) => {

  try {

    const { rideId } = req.body;

    console.log(rideId);

    // 🔥 Find Ride
    const ride = await RideDetails.findOne({
      rideId: rideId,
    });

    // 🔥 Check Ride
    if (!ride) {

      return res.status(404).json({
        message: "Ride not found",
      });

    }

    // 🔥 Current Driver Login
    const driverLogin =
      await driverLoginLog
        .findOne()
        .sort({ _id: -1 });

    // 🔥 Driver Details
    const driver =
      await User.findOne({
        customId:
          driverLogin.driverId,
      });
  
    // 🔥 Save Ongoing Ride
    await OngoingRide.create({
      rideId: rideId,
      riderId: ride.customId,
      driverId: driver.customId,
      driverName: driver.name,
      driverPhone: driver.phone,
      vehicleType:
        driver.vehicleType,
      pickup: ride.pickup,
      drop: ride.drop,
      status: "accepted",});
    // 🔥 Update Ride Status
    ride.status = "approved";
    await ride.save();
    res.json({
      message: "Ride Accepted ✅",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });}
});

app.get("/getongoingrides",async(req,res)=>{
   const ride=await OngoingRide.find();
   console.log(ride);
   return res.json(ride);
})

app.post("/postoffer", async (req, res) => {
  try {
    const { title, description } = req.body;
    await Offer.create({
      title,
      description,
    });
    res.json({
      message: "Offer Posted Successfully ✅",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Failed to post offer ❌",
    });
  }
});

app.get("/getoffers", async (req, res) => {

  try {

    const offers = await Offer.find().sort({
      createdAt: -1,
    });

    res.json(offers);

  } catch (err) {

    res.status(500).json({
      message: "Error fetching offers",
    });

  }
});

app.post("/api/route", async (req, res) => {
  try {
    const { pickup, drop } = req.body;

    // 1️⃣ Get routes from OSRM
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${drop.lng},${drop.lat}?alternatives=true&overview=full&geometries=geojson`;

    const osrmRes = await axios.get(osrmUrl);

    let routes = osrmRes.data.routes;

    if (!routes || routes.length === 0) {
      return res.status(400).json({ error: "No routes found" });
    }

    // 🔥 Filter valid routes
    routes = routes.filter(
      (r) => r.geometry && r.geometry.coordinates
    );

    let bestRoute = null;
    let bestScore = Infinity;

    const now = new Date();
    const time_of_day = now.getHours();
    const day_of_week = now.getDay();

    // 🔥 2️⃣ CALL AI ONLY ONCE (FIX)
    let traffic = 1; // default medium

    try {
      const aiRes = await axios.post(
        "https://ride-1-ffcj.onrender.com/predict",
        {
          time_of_day,
          day_of_week,
          distance_km: routes[0].distance / 1000,
          weather: 0,
        },
        { timeout: 2000 } // prevents hanging
      );

      console.log("AI Response:", aiRes.data);

      traffic = aiRes.data.traffic_level;
    } catch (err) {
      console.log("AI failed → using default traffic");
    }

    // 🔥 3️⃣ Route scoring
    for (let route of routes) {
      const distance = route.distance / 1000;
      const duration = route.duration / 60;

      const score =distance * 0.4 + duration * 0.4 +   traffic * 0.2;

      if (score < bestScore) {
        bestScore = score;
        bestRoute = route;
      }
    }

    // 4️⃣ Response
    res.json({
      message: "Routes fetched successfully",
      bestRoute,
      allRoutes: routes,
      traffic_level: traffic // optional (for UI)
    });

  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("🚕 Ride Booking Backend Running");
});


const cache = {};

app.get("/api/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query || query.length < 3) {
      return res.json([]); // 🔥 prevent bad calls
    }

    if (cache[query]) {
      return res.json(cache[query]);
    }

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: query,
          format: "json",
          limit: 5,
          countrycodes: "in",
        },
        headers: {
          "User-Agent": "ride-app",
        },
        timeout: 5000,
      }
    );

    const results = response.data.map((place) => ({
      name: place.display_name,
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lon),
    }));

    cache[query] = results;

    res.json(results);

  } catch (err) {
    console.error("Search API error:", err.message);
    res.json([]); // 🔥 never crash frontend
  }
});

app.get("/api/reverse", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "Missing lat/lng" });
    }

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          lat,
          lon: lng,
          format: "json",
        },
        headers: {
          "User-Agent": "ride-app",
        },
        timeout: 5000,
      }
    );

    const data = response.data;

    // 🔥 CLEAN ADDRESS (IMPORTANT)
    const addr = data.address;

    const cleanName =
      addr.road ||
      addr.suburb ||
      addr.village ||
      addr.town ||
      addr.city ||
      data.display_name;

    res.json({
      name: cleanName,
      fullAddress: data.display_name, // optional
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    });

  } catch (err) {
    console.error("Reverse error FULL:", err.response?.data || err.message);
    res.json({
      name: "Your Location",
      lat: req.query.lat,
      lng: req.query.lng,
    });
  }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});