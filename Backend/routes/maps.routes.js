const express = require("express");
const auth = require("../middlewares/auth.middleware.js");
const router = express.Router();
const mapController = require("../Controllers/map.controller.js");
const { query } = require("express-validator");

router.get(
  "/get-coordinates",
  query("address").isString().isLength({ min: 3 }),
  auth.authUser,
  mapController.getCoordinates
);

router.get(
  "/get-distance-time",
  query("origin").isString().isLength({ min: 3 }),
  query("destination").isString().isLength({ min: 3 }),
  auth.authUser,
  mapController.getDistanceTime
);

router.get('/get-suggestions',query('query').isString().isLength({min:3}),auth.authUser,mapController.getSuggestions);  

module.exports = router;
