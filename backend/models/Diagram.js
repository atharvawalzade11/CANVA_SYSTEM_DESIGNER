const mongoose = require('mongoose');

const NodeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  position: {
    x: { type: Number, required: true },
    y: { type: Number, required: true }
  },
  data: {
    label: { type: String, required: true },
    description: { type: String, default: '' },
    nodeType: { type: String, required: true }
  }
}, { _id: false });

const EdgeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  source: { type: String, required: true },
  target: { type: String, required: true },
  type: { type: String, default: 'smoothstep' },
  animated: { type: Boolean, default: false },
  markerEnd: { type: mongoose.Schema.Types.Mixed }
}, { _id: false });

const DiagramSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  nodes: [NodeSchema],
  edges: [EdgeSchema],
  thumbnail: { type: String, default: '' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Diagram', DiagramSchema);
