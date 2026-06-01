// Agent routes: create and list agents (protected)
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Agent = require('../models/Agent');
const auth = require('../middleware/authMiddleware');

// POST /api/agents - create a new agent (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await Agent.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ message: 'Agent with this email already exists' });
    }

    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const agent = new Agent({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      mobile: mobile.trim(),
      password: hashed,
    });

    await agent.save();

    const agentObj = agent.toObject();
    delete agentObj.password;

    return res.status(201).json({ success: true, agent: agentObj });
  } catch (err) {
    console.error('Create agent error', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/agents - list all agents (protected)
router.get('/', auth, async (req, res) => {
  try {
    const agents = await Agent.find().select('-password').sort({ createdAt: -1 });
    return res.json({ success: true, agents });
  } catch (err) {
    console.error('Get agents error', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/agents/:id - delete agent (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const agent = await Agent.findByIdAndDelete(id);
    if (!agent) {
      return res.status(404).json({ message: 'Agent not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Agent deleted successfully'
    });
  } catch (err) {
    console.error('Delete agent error', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
