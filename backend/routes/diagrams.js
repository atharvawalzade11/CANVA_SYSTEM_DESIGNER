const express = require('express');
const router = express.Router();
const Diagram = require('../models/Diagram');

// GET all diagrams
router.get('/', async (req, res) => {
  try {
    const diagrams = await Diagram.find()
      .select('name createdAt updatedAt nodes edges')
      .sort({ updatedAt: -1 });
    res.json({ success: true, data: diagrams });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single diagram
router.get('/:id', async (req, res) => {
  try {
    const diagram = await Diagram.findById(req.params.id);
    if (!diagram) {
      return res.status(404).json({ success: false, message: 'Diagram not found' });
    }
    res.json({ success: true, data: diagram });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create diagram
router.post('/', async (req, res) => {
  try {
    const { name, nodes, edges } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Diagram name is required' });
    }
    const diagram = new Diagram({ name: name.trim(), nodes: nodes || [], edges: edges || [] });
    const saved = await diagram.save();
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update diagram
router.put('/:id', async (req, res) => {
  try {
    const { name, nodes, edges } = req.body;
    const diagram = await Diagram.findByIdAndUpdate(
      req.params.id,
      { name, nodes, edges },
      { new: true, runValidators: true }
    );
    if (!diagram) {
      return res.status(404).json({ success: false, message: 'Diagram not found' });
    }
    res.json({ success: true, data: diagram });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE diagram
router.delete('/:id', async (req, res) => {
  try {
    const diagram = await Diagram.findByIdAndDelete(req.params.id);
    if (!diagram) {
      return res.status(404).json({ success: false, message: 'Diagram not found' });
    }
    res.json({ success: true, message: 'Diagram deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
