const userModel = require("../models/user.model.js");
const userService = require("../services/user.service.js");
const { validationResult } = require("express-validator");
const Blacklist = require("../models/blacklist.model.js");
module.exports.registerUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { fullname, email, password } = req.body;
  const isRegistered = await userModel.findOne({ email })
  if(isRegistered){
  return res.status(400).json({ message: "Email already registered" });
  }
  const { firstname, lastname } = fullname;
  try {
    const hashPassword = await userModel.hashPassword(password);
    const user = await userService.createUser({
      firstname,
      lastname,
      email,
      password: hashPassword,
    });
    const token = user.generateAuthToken();
    res.cookie("token", token);
    res.status(201).json({ message: "User created successfully", user, token });
  } catch (error) {
    next(error);
  }
};

module.exports.loginUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  
  try {
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = user.generateAuthToken();
    res.cookie("token", token);
    res
      .status(200)
      .json({ message: "User logged in successfully", user, token });
  } catch (error) {
    next(error);
  }
};

module.exports.getUserProfile = async (req, res, next) => {
  res
    .status(200)
    .json({ message: "User profile fetched successfully", user: req.user });
};

module.exports.logOut = async(req,res,next)=>{
  const token = req.cookies.token || req.headers.authorization.split(" ")[1];
  await Blacklist.create({token});
  res.clearCookie("token");
  res.status(200).json({message:"User logged out successfully"});
}