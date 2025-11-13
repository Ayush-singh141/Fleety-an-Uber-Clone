const mongoose = require('mongoose');

const passwordResetTokenSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  token: {
    type: String,
    required: true,
    // unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 120 // Automatically delete after 120 seconds (2 minutes)
  }
});

// Index for faster queries
passwordResetTokenSchema.index({ token: 1 }, { unique: true });
passwordResetTokenSchema.index({ email: 1 });

const PasswordResetToken = mongoose.model('PasswordResetToken', passwordResetTokenSchema);

module.exports = PasswordResetToken;