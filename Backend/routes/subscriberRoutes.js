import express from "express";
import Subscriber from "../models/Subscriber.js";

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const sub = await Subscriber.create(req.body);
    res.status(201).json({ success: true, data: sub });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
