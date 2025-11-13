const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const userController = require("../Controllers/user.controller.js");
const { authUser } = require("../middlewares/auth.middleware.js");
const OTP = require('../models/otp.model.js'); 
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');
const { validationResult } = require('express-validator');
const PasswordResetToken = require('../models/passwordResetToken.model.js');
const userModel = require('../models/user.model.js');
require('dotenv').config();
//console.log(process.env.USER_NODEMAILER,process.env.PASS_NODEMAILER)
router.post(
  "/register",
  [
    body("email").isEmail().withMessage("Invalid Email"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First Name must be at least 3 characters long"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  userController.registerUser
);

router.post('/login',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters long'),
],
userController.loginUser
)

router.get('/profile',authUser,userController.getUserProfile);

router.get('/logout',authUser,userController.logOut);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.USER_NODEMAILER,
    pass: process.env.PASS_NODEMAILER
  }
});

// Generate and send OTP
router.post('/send-otp', async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Email options
    const mailOptions = {
      from: 'Fleety <fleetyofficial@gmail.com>',
      to: email,
      subject: 'Your Fleety Verification Code',
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <!-- Header with Branding -->
          <div style="background: #2563eb; padding: 24px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 600;">
              <span style="color: #ffffff;">FLEETY</span> 
              <span style="color: #93c5fd; font-weight: 300;">NEXT LEVEL RIDES!</span>
            </h1>
          </div>
          
          <!-- Content Container -->
          <div style="padding: 32px; background: #ffffff;">
            <h2 style="color: #1e3a8a; margin-top: 0; font-size: 20px; font-weight: 600;">
              Secure Login Verification
            </h2>
            
            <p style="color: #4b5563; line-height: 1.6; margin-bottom: 24px;">
              Hello,<br>
              We received a request to access your Fleety account. Please use the following verification code:
            </p>
            
            <!-- OTP Display -->
            <div style="background: #f8fafc; border: 1px dashed #d1d5db; 
                      padding: 16px; margin: 24px 0; text-align: center; 
                      border-radius: 6px; font-size: 28px; letter-spacing: 4px; 
                      color: #1e40af; font-weight: 700;">
              ${otp}
            </div>
            
            <!-- Validity Notice -->
            <div style="background: #eff6ff; padding: 12px; border-radius: 6px; margin-bottom: 24px;">
              <p style="color: #1e40af; margin: 0; font-size: 14px;">
                ⏳ This code expires in <strong>2 minutes</strong><br>
                🔒 For your security, don't share this code with anyone
              </p>
            </div>
            
            <!-- Footer Text -->
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5; border-top: 1px solid #e5e7eb; padding-top: 16px; margin-bottom: 0;">
              If you didn't request this code, please secure your account by changing your password immediately.<br><br>
              <span style="color: #9ca3af;">© ${new Date().getFullYear()} Fleety Technologies. All rights reserved.</span>
            </p>
          </div>
          
          <!-- Brand Footer -->
          <div style="background: #f9fafb; padding: 16px; text-align: center; font-size: 12px; color: #6b7280;">
            <p style="margin: 4px 0;">
              <a href="#" style="color: #3b82f6; text-decoration: none;">Help Center</a> | 
              <a href="#" style="color: #3b82f6; text-decoration: none;">Privacy Policy</a> | 
              <a href="#" style="color: #3b82f6; text-decoration: none;">Terms of Service</a>
            </p>
            <p style="margin: 4px 0;">Fleety HQ, 123 Ride Lane, San Francisco, CA</p>
          </div>
        </div>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Save OTP to database
    const otpRecord = new OTP({ email, otp });
    await otpRecord.save();

    res.status(200).json({ 
      success: true, 
      message: 'OTP sent successfully' 
    });

  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send OTP',
      error: error.message 
    });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and OTP are required' 
      });
    }

    // Find and delete the OTP record (to prevent reuse)
    const otpRecord = await OTP.findOneAndDelete({ email, otp });

    if (!otpRecord) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid OTP or OTP expired' 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: 'OTP verified successfully' 
    });

  } catch (error) {
    console.error('Error verifying OTP:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to verify OTP',
      error: error.message 
    });
  }
});

router.post(
  '/forgot-password',
  [
    body('email').isEmail().withMessage('Please provide a valid email address')
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;
    console.log(email);
    const user = await userModel.findOne({email:email});
    if(!user){
      return res.status(400).json({
        success:false,
        message:'User not found'
      })
    }
    const resetToken = uuidv4();
    const resetLink = `http://localhost:5173/forgot-password/${resetToken}`;

    try {
      // Send email with reset link
      await transporter.sendMail({
        from: 'Fleety <fleetyofficial@gmail.com>',
        to: email,
        subject: 'Password Reset Request',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">Password Reset</h2>
            <p>You requested to reset your password. Click the link below to proceed:</p>
            <a href="${resetLink}" 
               style="display: inline-block; padding: 10px 20px; background: #2563eb; color: white; text-decoration: none; border-radius: 4px; margin: 15px 0;">
              Reset Password
            </a>
            <p>If you didn't request this, please ignore this email.</p>
            <p style="font-size: 12px; color: #6b7280;">This link will expire in 1 hour.</p>
          </div>
        `
      });
      const passwordResetToken = new PasswordResetToken({
        email,
        token: resetToken
      });
      await passwordResetToken.save();
      // Return the token in response (for testing purposes)
      res.status(200).json({ 
        message: 'Reset link sent to email',
        resetToken, // In production, you might not want to return this
        resetLink   // For development/testing convenience
      });

    } catch (error) {
      console.error('Error sending reset email:', error);
      res.status(500).json({ error: 'Failed to send reset email' });
    }
  }
);

router.post(
  '/verify-reset-token',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('token').notEmpty().withMessage('Token is required')
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }

    const { email, token } = req.body;

    try {
      // Find token document
      const tokenDoc = await PasswordResetToken.findOne({ 
        email: email.toLowerCase() 
      });

      // Check if token exists
      if (!tokenDoc) {
        return res.status(400).json({
          success: false,
          error: 'No password reset request found for this email'
        });
      }

      // Compare tokens
      if (tokenDoc.token !== token) {
        return res.status(400).json({
          success: false,
          error: 'Invalid token'
        });
      }

      // If we get here, token is valid
      res.status(200).json({
        success: true,
        message: 'Token is valid',
        email: tokenDoc.email
      });

    } catch (error) {
      console.error('Token verification error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to verify token'
      });
    }
  }
);

router.post(
  '/change-password',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    // body('oldPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters long')
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, newPassword } = req.body;

    try {
      // Find user by email with password selected
      const user = await userModel.findOne({ email }).select('+password');
      
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      // // Verify old password
      // const isMatch = await user.comparePassword(oldPassword);
      // if (!isMatch) {
      //   return res.status(400).json({
      //     success: false,
      //     error: 'Current password is incorrect'
      //   });
      // }

      // Hash new password
      const hashedPassword = await userModel.hashPassword(newPassword);

      // Update password
      user.password = hashedPassword;
      await user.save();

      // Return success without sensitive data
      const userWithoutPassword = user.toObject();
      delete userWithoutPassword.password;

      res.status(200).json({
        success: true,
        message: 'Password updated successfully',
        user: userWithoutPassword
      });

    } catch (error) {
      console.error('Password change error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to change password'
      });
    }
  }
);
module.exports = router;
