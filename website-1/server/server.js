const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const inquiryRoutes = require("./routes/inquiryRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/inquiry", inquiryRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.get("/", (req, res) => {
  res.send("Service Inquiry Backend is running");
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
