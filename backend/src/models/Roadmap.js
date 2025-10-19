const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  goal: { type: String, required: true },
  skills: { type: [String], default: [] },
  interests: { type: [String], default: [] },
  roadmap: { type: Object, required: true }, // Store JSON roadmap
  milestonesCompleted: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', RoadmapSchema);
