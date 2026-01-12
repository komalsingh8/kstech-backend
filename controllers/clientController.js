import ClientRequirement from "../models/ClientRequirement.js";
import { sendEmail } from "../utils/sendEmail.js";

/* ===== Submit Requirement ===== */
export const submitRequirement = async (req, res) => {
  try {
    console.log("📩 submitRequirement HIT"); // DEBUG LINE

    const { projectType, description, budget } = req.body;

    if (!projectType || !description) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const requirement = await ClientRequirement.create({
      userId: req.user._id,
      projectType,
      description,
      budget,
    });

    // 🔔 EMAIL TO ADMIN (YOU)
    await sendEmail({
      to: process.env.EMAIL_FROM,
      subject: "📌 New Client Requirement - KS Tech",
      html: `
        <h2>New Requirement Submitted</h2>
        <p><strong>Project:</strong> ${projectType}</p>
        <p><strong>Description:</strong> ${description}</p>
        <p><strong>Budget:</strong> ${budget || "Not specified"}</p>
      `,
    });

    res.status(201).json({
      message: "Requirement submitted successfully",
      requirement,
    });
  } catch (error) {
    console.error("❌ submitRequirement error:", error);
    res.status(500).json({ message: error.message });
  }
};
