const userModel = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Blacklist = require("../models/blacklist.model.js");
const Captain = require("../models/captain.model.js");
module.exports.authUser = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  const blacklistedToken = await Blacklist.findOne({token});
  if(blacklistedToken){
    return res.status(401).json({message:"Unauthorized"});
  }
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await userModel.findById(decoded._id);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports.authCaptain = async (req,res,next) =>{
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  const blacklistedToken = await Blacklist.findOne({token});
  if(blacklistedToken){
    return res.status(401).json({message:"Unauthorized"});
  }
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.captain = await Captain.findById(decoded._id);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}
