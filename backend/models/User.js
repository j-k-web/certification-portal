const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Communication Skills assessment
  passed: { type: Boolean, default: false },       // true once they score the pass mark
  bestScore: { type: Number, default: 0 },          // highest score so far (for the admin only)
  attempts: { type: Number, default: 0 },
  passedAt: { type: Date, default: null },

  // Certificate payment (KSh 1050). Older accounts may still hold the previous
  // `paid` / `paidAt` fields from the KSh 500 papers fee; those are no longer used.
  certificatePaid: { type: Boolean, default: false },
  certificatePaidAt: { type: Date, default: null },
  buniCheckoutID: { type: String, default: null }, // KCB STK push id, used to match the callback

  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null }
});

module.exports = mongoose.model('User', userSchema);
