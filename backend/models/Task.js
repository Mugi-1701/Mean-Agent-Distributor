// Task model: represents leads/tasks assigned to agents
const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    notes: { type: String },
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', TaskSchema);
