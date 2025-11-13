const express = require("express");
const router = express.Router();
const {body} = require("express-validator");
const captainController = require("../Controllers/captain.controller.js");
const { authCaptain } = require("../middlewares/auth.middleware.js");
const Captain = require("../models/captain.model.js");
const OTP = require("../models/otp.model.js");
const nodemailer = require("nodemailer");
require('dotenv').config();
const { validationResult } = require('express-validator');

router.post('/register',[
    body("email").isEmail().withMessage("Invalid Email"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First Name must be at least 3 characters long"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body('vehicle.color').isLength({min:3}).withMessage('Color must bet at least 3 characters long'),
    body('vehicle.plate').isLength({min:3}).withMessage('Plate must bet at least 3 characters long'),
    body('vehicle.capacity').isInt({min:1}).withMessage('Capacity must bet at least 1 '),
    body('vehicle.vehicleType').isIn(['car','motorcycle','auto']).withMessage('Invalid Vehicle Type'),
],
 captainController.registerCaptain
);
router.post("/login",[
    body("email").isEmail().withMessage("Invalid Email"),
    body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
],captainController.loginCaptain);

router.get("/profile",authCaptain,captainController.getCaptainProfile);

router.get('/logout', authCaptain , captainController.logoutCaptain);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.USER_NODEMAILER,
    pass: process.env.PASS_NODEMAILER
  }
});

router.post('/send-otp', async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }
    const captain = await Captain.findOne({email});
    if(!captain){
      return res.status(400).json({success:false,message:'Captain not found'});
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Email options
    const mailOptions = {
      from: 'Fleety <fleetyofficial@gmail.com>',
      to: email,
      subject: 'Your Fleety Verification Code',
      html: `
       <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border: 1px solid #e5e7eb;">
  <!-- Hero Header -->
  <div style="background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%); padding: 32px; text-align: center;">
    <img src="https://fleety.com/logo-white.png" alt="Fleety" style="height: 40px; margin-bottom: 16px;">
    <h1 style="color: white; margin: 0; font-size: 22px; font-weight: 600; letter-spacing: 0.5px;">
      CAPTAIN PASSWORD RESET
    </h1>
  </div>
  
  <!-- Content Area -->
  <div style="padding: 32px; background: #ffffff;">
    <h2 style="color: #111827; margin-top: 0; font-size: 20px; font-weight: 600;">
      Hello Captain,
    </h2>
    
    <p style="color: #4b5563; line-height: 1.6; margin-bottom: 24px;">
      We received a request to reset your Fleety captain account password. Here's your secure verification code:
    </p>
    
    <!-- OTP Display -->
    <div style="background: #f8fafc; border: 1px solid #e5e7eb; 
              padding: 20px; margin: 24px 0; text-align: center; 
              border-radius: 8px; font-size: 32px; letter-spacing: 6px; 
              color: #1e40af; font-weight: 700; font-family: monospace;">
      ${otp}
    </div>
    
    <!-- Action Card -->
    <div style="background: #f9fafb; border-left: 4px solid #2563eb; padding: 16px; border-radius: 4px; margin-bottom: 24px;">
      <p style="color: #111827; margin: 0; font-size: 14px; font-weight: 500;">
        🚨 <strong>Security Alert:</strong> This code will expire in <strong style="color: #dc2626;">2 minutes</strong>
      </p>
      <p style="color: #4b5563; margin: 8px 0 0 0; font-size: 13px;">
        For your account's security, never share this code with anyone.
      </p>
    </div>
    
    <!-- Captain Tips -->
    <div style="background: #eff6ff; padding: 16px; border-radius: 6px; margin-bottom: 24px;">
      <p style="color: #1e40af; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">
        ⚓ Captain's Tip:
      </p>
      <p style="color: #1e40af; margin: 0; font-size: 13px;">
        Use the Fleety Captain app for faster access to ride requests and earnings reports.
      </p>
    </div>
  </div>
  
  <!-- Footer -->
  <div style="background: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-top: 1px solid #e5e7eb;">
    <p style="margin: 0 0 12px 0;">
      <a href="https://fleety.com/support" style="color: #2563eb; text-decoration: none; margin: 0 8px;">Help Center</a>
      <a href="https://fleety.com/privacy" style="color: #2563eb; text-decoration: none; margin: 0 8px;">Privacy</a>
      <a href="https://fleety.com/terms" style="color: #2563eb; text-decoration: none; margin: 0 8px;">Terms</a>
    </p>
    <p style="margin: 8px 0; font-size: 11px;">
      © ${new Date().getFullYear()} Fleety Technologies Inc.<br>
      123 Captain's Way, San Francisco, CA 94107
    </p>
    <p style="margin: 8px 0 0 0; font-size: 11px;">
      This email was sent to you as part of your Fleety Captain account.
      <br>Update your <a href="https://fleety.com/preferences" style="color: #2563eb;">email preferences</a>.
    </p>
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
      const user = await Captain.findOne({ email }).select('+password');
      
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
      const hashedPassword = await Captain.hashPassword(newPassword);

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