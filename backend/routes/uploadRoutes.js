// Upload and parse CSV/XLSX/XLS files, distribute rows to agents and create Tasks
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const xlsx = require('xlsx');
const auth = require('../middleware/authMiddleware');
const Agent = require('../models/Agent');
const Task = require('../models/Task');

// Use memory storage so we can access file buffer directly
const storage = multer.memoryStorage();

// Accept only CSV/XLS/XLSX by extension
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowed = ['.csv', '.xls', '.xlsx'];
  if (!allowed.includes(ext)) {
    return cb(new Error('Invalid file type'), false);
  }
  cb(null, true);
};

const upload = multer({ storage, fileFilter });

// Helper: normalize header name to expected field
const mapHeaders = (headers) => {
  const mapping = {};
  headers.forEach((h) => {
    const key = String(h).trim().toLowerCase();
    if (key === 'firstname' || key === 'first name' || key === 'first_name' || key === 'first') {
      mapping.firstName = h;
    } else if (key === 'phone' || key === 'mobile' || key === 'phone number' || key === 'telephone') {
      mapping.phone = h;
    } else if (key === 'notes' || key === 'note' || key === 'comments') {
      mapping.notes = h;
    }
  });
  return mapping;
};

// POST /api/upload - upload and distribute rows
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded or invalid file type' });

    // Parse file using xlsx (works for CSV/XLS/XLSX)
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) return res.status(400).json({ success: false, message: 'Uploaded file contains no sheets' });

    const sheet = workbook.Sheets[sheetName];
    // Convert first sheet to JSON. defval ensures empty cells are empty strings.
    const rows = xlsx.utils.sheet_to_json(sheet, { defval: '' });

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(400).json({ success: false, message: 'No data rows found in uploaded file' });
    }

    // Map headers and validate required columns
    const headers = Object.keys(rows[0]);
    const headerMap = mapHeaders(headers);
    if (!headerMap.firstName || !headerMap.phone || !headerMap.notes) {
      return res.status(400).json({ success: false, message: 'Missing required columns: FirstName, Phone, Notes' });
    }

    // Fetch agents and ensure exactly 5 agents exist
    const agents = await Agent.find().sort({ createdAt: 1 });
    if (!agents || agents.length !== 5) {
      return res.status(400).json({ success: false, message: 'Exactly 5 agents required' });
    }

    // Prepare tasks to insert
    const tasksToInsert = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const firstName = String(row[headerMap.firstName] || '').trim();
      const phone = String(row[headerMap.phone] || '').trim();
      const notes = String(row[headerMap.notes] || '').trim();

      // Validate required fields for each row
      if (!firstName || !phone) {
        return res.status(400).json({ success: false, message: `Missing required data in row ${i + 1}` });
      }

      // Round-robin assignment: agent index = i % agents.length
      const agentIndex = i % agents.length;
      const assignedAgent = agents[agentIndex]._id;

      tasksToInsert.push({ firstName, phone, notes, assignedAgent });
    }

    // Bulk insert tasks
    const inserted = await Task.insertMany(tasksToInsert);

    return res.json({ success: true, totalRows: rows.length, agents: agents.length, tasksCreated: inserted.length });
  } catch (err) {
    console.error('Upload processing error', err);
    // Multer fileFilter error bubbles here as generic Error
    if (err.message && err.message.includes('Invalid file type')) {
      return res.status(400).json({ success: false, message: 'Invalid file type' });
    }
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
