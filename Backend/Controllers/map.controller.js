const mapsService = require('../services/maps.service.js');
const {validationResult} = require('express-validator');
module.exports.getCoordinates = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    try {
        const {address} = req.query;
        const coordinates = await mapsService.getAddressCoordinate(address);
        res.status(200).json(coordinates);
    } catch (error) {
        res.status(404).json({ error: 'Coordinates not found' });
    }
}
module.exports.getDistanceTime = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    try {
        const {origin,destination} = req.query;
        const distanceTime = await mapsService.getDistanceTime(origin,destination);
        res.status(200).json(distanceTime);
    } catch (error) {
        res.status(404).json({ error: 'Distance and time not found' });
    }
}
module.exports.getSuggestions = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    try {
        const {query} = req.query;
        const suggestions = await mapsService.getSuggestions(query);
        res.status(200).json(suggestions);
    } catch (error) {
        res.status(404).json({ error: 'Suggestions not found' });
    }
}