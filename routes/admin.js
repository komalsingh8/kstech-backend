import express from "express";
import { adminAuth } from "../middleware/adminAuth.js";
import ClientRequirement from "../models/ClientRequirement.js";

const router = express.Router();

/* ================================
   GET all client requirements
   ================================ */
router.get("/requirements", adminAuth, async (req, res) => {
  try {
    const requirements = await ClientRequirement.find()
      .sort({ createdAt: -1 });

    res.json(requirements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================================
   UPDATE requirement status
   ================================ */
router.put("/requirements/:id", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updatedRequirement =
      await ClientRequirement.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

    if (!updatedRequirement) {
      return res.status(404).json({ message: "Requirement not found" });
    }

    res.json(updatedRequirement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================================
   DELETE a requirement
   ================================ */
router.delete("/requirements/:id", adminAuth, async (req, res) => {
  try {
    const deleted = await ClientRequirement.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Requirement not found" });
    }

    res.json({ message: "Requirement deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
