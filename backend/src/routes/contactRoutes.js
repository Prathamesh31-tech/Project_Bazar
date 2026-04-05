const express = require("express");

const Enquiry = require("../models/Enquiry");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return res.json({ success: true, enquiries });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load enquiries." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, email, projectType, budget, message } = req.body;

    if (!name || !email || !projectType || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, project type, and message are required."
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      projectType,
      budget,
      message
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully and saved to the admin inbox.",
      enquiry
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to submit enquiry." });
  }
});

module.exports = router;
