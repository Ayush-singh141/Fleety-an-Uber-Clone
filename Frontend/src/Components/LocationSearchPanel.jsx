import React, { useState, useEffect } from 'react'
import { FaLocationDot } from "react-icons/fa6";
import axios from 'axios';

const LocationSearchPanel = ({vehiclePanel, setVehiclePanel, setpanelOpen, searchQuery, setPickUp, setDestination, isPickup}) => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchLocations = async () => {
            if (!searchQuery || searchQuery.length < 3) {
                setLocations([]);
                return;
            }
            
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                    params: { query: searchQuery },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setLocations(response.data);
            } catch (error) {
                console.error('Error fetching locations:', error);
                setLocations([]);
            } finally {
                setLoading(false);
            }
        };

        const debounceTimer = setTimeout(fetchLocations, 500);
        return () => clearTimeout(debounceTimer);
    }, [searchQuery]);
    
    return (
        <div className='m-0'>
            {loading ? (
                <div className="flex items-center justify-center p-4">
                    <div className="w-8 h-8 border-b-2 border-gray-900 rounded-full animate-spin"></div>
                </div>
            ) : locations.length > 0 ? (
                locations.map((location, idx) => {
                    return (
                        <div 
                            key={idx} 
                            onClick={() => {
                                if (isPickup) {
                                    setPickUp(location);
                                } else {
                                    setDestination(location);
                                }
                                // setVehiclePanel(!vehiclePanel);
                                // setpanelOpen(false);
                            }} 
                            className='flex items-center w-full gap-2 p-2 my-2 font-medium transition-colors duration-200 border-2 border-gray-200 rounded-lg cursor-pointer sm:gap-3 md:gap-4 sm:p-3 md:p-4 sm:my-3 md:my-4 sm:font-semibold hover:border-gray-400 active:border-black sm:rounded-xl hover:bg-gray-50'
                        >
                            <div className='p-1.5 sm:p-2 bg-[#eeeeee] h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 flex justify-center items-center rounded-full'>
                                <FaLocationDot className='text-sm text-gray-600 sm:text-base md:text-lg' />
                            </div>
                            <h4 className='text-base font-medium leading-tight text-gray-800 sm:text-base md:text-lg sm:font-semibold'>{location}</h4>
                        </div>
                    )
                })
            ) : searchQuery && searchQuery.length >= 3 ? (
                <div className="p-4 text-center text-gray-500">No locations found</div>
            ) : null}
        </div>
    )
}

export default LocationSearchPanel