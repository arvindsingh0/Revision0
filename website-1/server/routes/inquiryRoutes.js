const express = require("express");
const Inquiry = require("../models/Inquiry");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, message } = req.body;

    if (!name || !message) {
      return res.status(400).json({ message: "Name and message are required" });
    }
    const inquiry = new Inquiry({
      name,
      message,
    });

    await inquiry.save();

    res.status(201).json({ message: "Inquiry saved successfully" });
  } catch (error) {
      console.error("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
