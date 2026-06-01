// Routes to fetch distributions grouped by agent
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Agent = require('../models/Agent');
const auth = require('../middleware/authMiddleware');

// GET /api/distributions - return tasks grouped by agent
router.get('/', auth, async (req, res) => {
  try {
    // Fetch tasks and populate assignedAgent details (name, email, mobile)
    const tasks = await Task.find().populate('assignedAgent', 'name email mobile').sort({ createdAt: -1 });

    // Group tasks by agent id
    const map = new Map();
    for (const t of tasks) {
      const agent = t.assignedAgent;
      const agentId = agent ? agent._id.toString() : 'unassigned';
      if (!map.has(agentId)) {
        map.set(agentId, { agentName: agent ? agent.name : 'Unassigned', tasks: [] });
      }
      // push task details (exclude assignedAgent to avoid nesting)
      map.get(agentId).tasks.push({ _id: t._id, firstName: t.firstName, phone: t.phone, notes: t.notes, createdAt: t.createdAt });
    }

    // Convert map values to array
    const result = Array.from(map.values());
    return res.json(result);
  } catch (err) {
    console.error('Distributions error', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
