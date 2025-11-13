const express = require("express");
const router = express.Router();
const { body, query } = require("express-validator");

const auth = require("../middlewares/auth.middleware.js");
const rideController = require("../Controllers/ride.controller.js");

router.post(
  "/create-ride",
  auth.authUser,
  body("pickup")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid pickup address"),
  body("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination address"),
  body("vehicleType")
    .isString()
    .isIn(["car", "moto", "auto"])
    .withMessage("Invalid vehicle type"),
  rideController.createRide
);

router.get('/get-fare',
  auth.authUser,
  query('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
  query('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
  rideController.getFare
)
router.post('/confirm-ride',
  auth.authCaptain,
  body('rideId').isMongoId().withMessage('Invalid ride id'),
  rideController.confirmRide
)
router.get('/start-ride',
  auth.authCaptain,
  query('rideId').isMongoId().withMessage('Invalid ride id'),
  query('otp').isString().isLength({ min: 6, max: 6 }).withMessage('Invalid OTP'),
  rideController.startRide
);
router.post('/end-ride',
  auth.authCaptain,
  body('rideId').isMongoId().withMessage('Invalid ride id'),
  rideController.endRide
);
module.exports = router;
