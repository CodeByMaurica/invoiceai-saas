const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * Generates a professional invoice description.
 * This is a demo AI-style generator that works without an OpenAI API key.
 * Later, this route can be upgraded to call the real OpenAI API.
 */
router.post("/generate-description", authMiddleware, async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        message: "Prompt is required",
      });
    }

    const description = `Professional services for ${prompt}, including consultation, planning, implementation, quality assurance, revisions, final delivery, and client support.`;

    res.json({
      description,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to generate description",
      error: error.message,
    });
  }
});

module.exports = router;