const Blacklist = require("../models/blacklist.model.js");
const captainModel = require("../models/captain.model.js");
const captainService = require('../services/captain.service.js');
const {validationResult} = require('express-validator');
module.exports.registerCaptain = async function(req,res,next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }
    const {fullname, email, password ,vehicle} = req.body;
    const isRegistered = await captainModel.findOne({email});
    if(isRegistered){
        return res.status(400).json({ message: "Captain already registered" });
    }
    const hashedPassword = await captainModel.hashPassword(password);
    try {
        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashedPassword,
            color: vehicle.color,
            plate: vehicle.plate,
            capacity: vehicle.capacity,
            vehicleType: vehicle.vehicleType
        });

        const token = captain.generateAuthToken();
        res.cookie('token',token);
        res.status(201).json({
            success: true,
            data: captain,
            token
        });
    } catch (error) {
        next(error);
    }
}

module.exports.loginCaptain = async function(req,res,next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }
    const {email,password} = req.body;
    const captain = await captainModel.findOne({email}).select("+password");

    if(!captain){
        return res.status(401).json({message: 'Invalid email or password'});
    }

    const isMatch = await captain.comparePassword(password);
    if(!isMatch){
        return res.status(401).json({message: 'Invalid email or password'});
    }
    const token = captain.generateAuthToken();
    captain.status = "active";
    await captain.save();
    res.cookie('token',token);
    res.status(200).json({token,captain});
}

module.exports.getCaptainProfile = async(req,res,next)=>{
    return res.status(200).json({captain: req.captain});
}

module.exports.logoutCaptain = async(req,res,next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    await Blacklist.create({token});
    const captain = await captainModel.findById(req.captain._id);
    captain.status = "inactive";
    await captain.save();
    res.clearCookie('token');

    res.status(200).json({message: 'Logout Successfull!'});
}