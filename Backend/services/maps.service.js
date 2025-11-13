const axios = require('axios');
require('dotenv').config();
const Captain = require('../models/captain.model.js');
module.exports.getAddressCoordinate = async (address) => {
    try {
        const googleApiKey = process.env.GOOGLE_MAPS_API_KEY;
        if (!googleApiKey) {
            throw new Error('Google Maps API key is not configured');
        }

        if (!address) {
            throw new Error('Address is required');
        }

        // Encode the address for URL
        const encodedAddress = encodeURIComponent(address);
        
        // Make request to Google Geocoding API
        const response = await axios.get(
            `https://maps.googleapis.com/maps/api/geocode/json?` +
            `address=${encodedAddress}` +
            `&key=${googleApiKey}`
        );

        // Check if we got any results
        if (!response.data.results || response.data.results.length === 0) {
            throw new Error('No coordinates found for the given address');
        }

        // Get the first result's coordinates
        const location = response.data.results[0].geometry.location;

        return {
            ltd: location.lat,
            lng: location.lng,
            formattedAddress: response.data.results[0].formatted_address,
            placeId: response.data.results[0].place_id,
            types: response.data.results[0].types
        };
    } catch (error) {
        throw new Error(`Failed to get coordinates: ${error.message}`);
    }
}

module.exports.getDistanceTime = async (origin, destination) => {
    try {
        const googleApiKey = process.env.GOOGLE_MAPS_API_KEY;
        if (!googleApiKey) {
            throw new Error('Google Maps API key is not configured');
        }

        if (!origin || !destination) {
            throw new Error('Both origin and destination are required');
        }

        // Encode the addresses for URL
        const encodedOrigin = encodeURIComponent(origin);
        const encodedDestination = encodeURIComponent(destination);
        
        // Make request to Google Distance Matrix API
        const response = await axios.get(
            `https://maps.googleapis.com/maps/api/distancematrix/json?` +
            `origins=${encodedOrigin}` +
            `&destinations=${encodedDestination}` +
            `&mode=driving` + // Default to driving mode
            `&language=en` +
            `&key=${googleApiKey}`
        );

        // Check if we got any results
        if (!response.data.rows || response.data.rows.length === 0) {
            throw new Error('No route found between the given locations');
        }

        const result = response.data.rows[0].elements[0];

        // Check if the route is valid
        if (result.status !== 'OK') {
            throw new Error(`Route calculation failed: ${result.status}`);
        }

        return {
            distance: {
                text: result.distance.text, // e.g., "5.2 km"
                value: result.distance.value // in meters
            },
            duration: {
                text: result.duration.text, // e.g., "12 mins"
                value: result.duration.value // in seconds
            },
            originAddress: response.data.origin_addresses[0],
            destinationAddress: response.data.destination_addresses[0]
        };
    } catch (error) {
        throw new Error(`Failed to get distance and time: ${error.message}`);
    }
}

module.exports.getSuggestions = async (input) => {
    if (!input) {
        throw new Error('query is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        if (response.data.status === 'OK') {
            return response.data.predictions.map(prediction => prediction.description).filter(value => value);
        } else {
            throw new Error('Unable to fetch suggestions');
        }
    } catch (err) {
        console.error(err);
        throw err;
    }
}

module.exports.getCaptainsInTheRadius = async (ltd, lng, radius,vehicleType) => {

    // radius in km


    const captains = await Captain.find({
        location: {
            $geoWithin: {
                $centerSphere: [ [ ltd, lng ], radius / 6371 ]
            }
        }
    });
    if(vehicleType === 'moto'){
        vehicleType = 'motorcycle';
    }
    const filteredCaptains = captains.filter(
        (captain) => captain.vehicle?.vehicleType === vehicleType
      );

    return filteredCaptains;


}