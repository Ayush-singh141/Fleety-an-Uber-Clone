import React from 'react'
import { FaUser } from "react-icons/fa";  
import { RiArrowDownWideLine } from "react-icons/ri";

const VehiclePanelComponent = ({setVehiclePanel,setConfirmedRide,fares,confirmedRideDetails,setConfirmedRideDetails}) => {
  const vehicles = [
    {
      id: 1,
      name: "FleetyGo",
      image: "/public/car.png",
      alt: "car",
      capacity: 4,
      timeAway: "2 mins away",
      description: "Affordable, Compact Rides",
      price: `₹${fares.car}`
    },
    {
      id: 2,
      name: "Moto",
      image: "/public/bike.png",
      alt: "moto",
      capacity: 1,
      timeAway: "4 mins away",
      description: "Affordable Motorcycle Rides",
      price: `₹${fares.moto}`
    },
    {
      id: 3,
      name: "FleetyAuto",
      image: "/public/auto.png",
      alt: "auto",
      capacity: 5,
      timeAway: "1 mins away",
      description: "Affordable Auto Rides",
      price: `₹${fares.auto}`
    }
  ];

  return (
    <div className="w-full">
      {/* Close Button - Responsive positioning and sizing */}
      <div className="flex justify-center mb-3 sm:mb-4">
        <RiArrowDownWideLine 
          onClick={() => {setVehiclePanel(false)}} 
          className="transition-colors cursor-pointer hover:text-gray-800" 
          size={24} 
          color="grey"
        />
      </div>
      
      {/* Title - Responsive text sizing */}
      <h3 className="mb-4 text-xl font-bold text-center sm:mb-5 sm:text-2xl md:text-3xl sm:text-left">
        Choose A Vehicle
      </h3>

      {/* Vehicle Options - Responsive spacing */}
      <div className="space-y-3 sm:space-y-4">
        {vehicles.map((vehicle) => (
          <div 
          onClick={()=>{setConfirmedRideDetails({...confirmedRideDetails,vehicleType:vehicle.alt}); setConfirmedRide(true); setVehiclePanel(false)}}
            key={vehicle.id}
            className="flex items-center justify-between w-full p-3 transition-colors duration-200 border-2 border-gray-200 cursor-pointer sm:p-4 md:p-5 hover:border-gray-400 active:border-black rounded-xl hover:bg-gray-50"
          >
            {/* Vehicle Image - Responsive sizing */}
            <div className="flex-shrink-0">
              <img
                className="object-contain w-auto h-10 sm:h-12 md:h-16 lg:h-20"
                src={vehicle.image}
                alt={vehicle.alt}
              />
            </div>

            {/* Vehicle Details - Responsive layout and text */}
            <div className="flex-1 min-w-0 px-3 sm:px-4 md:px-6">
              <div className="flex items-center gap-2 mb-1 sm:gap-3 md:gap-4">
                <h4 className="text-base font-semibold truncate sm:text-lg md:text-xl">
                  {vehicle.name}
                </h4>
                <span className="flex items-center flex-shrink-0 gap-1 px-2 py-1 text-xs font-medium bg-gray-100 rounded-full sm:text-sm">
                  <FaUser className="text-xs sm:text-sm" />
                  <span>{vehicle.capacity}</span>
                </span>
              </div>
              <h5 className="mb-1 text-xs font-semibold text-gray-800 sm:text-sm md:text-base">
                {vehicle.timeAway}
              </h5>
              <p className="text-xs font-normal text-gray-600 truncate sm:text-sm">
                {vehicle.description}
              </p>
            </div>

            {/* Price - Responsive sizing */}
            <div className="flex-shrink-0">
              <h2 className="text-lg font-semibold text-right sm:text-xl md:text-2xl lg:text-3xl">
                {vehicle.price}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VehiclePanelComponent