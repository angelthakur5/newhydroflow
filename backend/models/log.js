// models/Log.js
// Mongoose schema for a single water intake log entry

const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  // The user's nickname (no authentication — just a name-based identifier)
  nick: {
    type: String,
    required: true,
    trim: true,
    maxlength: 60
  },
  // Date string in YYYY-MM-DD format (the "day bucket" for daily totals)
  day: {
    type: String,
    required: true,
    match: /^\d{4}-\d{2}-\d{2}$/
  },
  // Number of cups logged in this entry
  cups: {
    type: Number,
    required: true,
    min: 0.1,
    max: 50
  },
  // Optional note (e.g. "after gym")
  note: {
    type: String,
    default: '',
    trim: true,
    maxlength: 120
  },
  // Original client-side timestamp (milliseconds since epoch)
  ts: {
    type: Number,
    required: true
  }
}, {
  // Adds createdAt and updatedAt automatically
  timestamps: true
});

// Index for fast per-user queries sorted by time
logSchema.index({ nick: 1, ts: -1 });
// Index for daily totals queries
logSchema.index({ nick: 1, day: 1 });

module.exports = mongoose.model('Log', logSchema);