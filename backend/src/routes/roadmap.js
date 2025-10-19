const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Roadmap = require('../models/Roadmap');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate personalized roadmap
router.post('/generate', auth, async (req, res) => {
  try {
    const { goal, skills, interests } = req.body;
    if (!goal) return res.status(400).json({ message: 'Please provide a career goal' });

    const prompt = `
Create a structured 6-month roadmap for a user who wants to become a ${goal}.
Current skills: ${skills || 'none'}.
Interests: ${interests || 'none'}.
Output **only** valid JSON (no extra text, no markdown fences) in this exact shape:
{
  "months": [
    { "month": 1, "focus": "...", "milestones": ["..."] }
  ]
}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    let roadmapText = result.response.text();

    // Sanitize
    roadmapText = roadmapText.replace(/```json/g, '').replace(/```/g, '').trim();
    const jsonMatch = roadmapText.match(/\{[\s\S]*\}/);
    let roadmapJSON;
    if (!jsonMatch) {
      roadmapJSON = { raw: roadmapText };
    } else {
      try {
        roadmapJSON = JSON.parse(jsonMatch[0]);
      } catch {
        roadmapJSON = { raw: roadmapText };
      }
    }

    // Save roadmap
    const roadmap = new Roadmap({
      user: req.user.id,
      goal,
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      interests: interests ? interests.split(',').map(s => s.trim()) : [],
      roadmap: roadmapJSON,
    });

    await roadmap.save();
    res.json({ message: 'Roadmap generated successfully', roadmap });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error generating roadmap', error: err.message });
  }
});

// Fetch user’s saved roadmaps
router.get('/my', auth, async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(roadmaps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching roadmaps' });
  }
});

// Update milestone status
router.patch('/:id/milestone', auth, async (req, res) => {
  try {
    const { milestone } = req.body;
    const roadmap = await Roadmap.findOne({ _id: req.params.id, user: req.user.id });
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });

    if (!roadmap.milestonesCompleted.includes(milestone)) {
      roadmap.milestonesCompleted.push(milestone);
      await roadmap.save();
    }

    res.json(roadmap);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating milestone' });
  }
});

// ✅ Mark milestone as completed
router.put("/:id/milestone", async (req, res) => {
  const { id } = req.params;
  const { milestone } = req.body;

  try {
    const roadmap = await Roadmap.findById(id);
    if (!roadmap) {
      return res.status(404).json({ message: "Roadmap not found" });
    }

    // Check if milestone already exists in milestonesCompleted
    if (roadmap.milestonesCompleted.includes(milestone)) {
      return res.status(400).json({ message: "Milestone already completed" });
    }

    roadmap.milestonesCompleted.push(milestone);
    await roadmap.save();

    res.json({
      message: "Milestone marked as completed",
      roadmap,
    });
  } catch (error) {
    console.error("Error updating milestone:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
