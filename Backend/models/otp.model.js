const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const OTPSchema = new Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  otp: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 6
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 120 // Document expires after 120 seconds (2 minutes)
  }
});

// Index for faster queries
OTPSchema.index({ email: 1, otp: 1 }, { unique: true });

const OTP = mongoose.model('OTP', OTPSchema);

module.exports = OTP;