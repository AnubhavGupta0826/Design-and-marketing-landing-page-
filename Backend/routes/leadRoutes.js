import express from "express";
import Lead from "../models/Lead.js";

const router = express.Router();

// Save Lead
router.post("/add", async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
