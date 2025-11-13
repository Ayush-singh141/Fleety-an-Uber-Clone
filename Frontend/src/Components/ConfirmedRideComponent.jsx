import React from "react";
import { FaUser } from "react-icons/fa";
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
const ConfirmedRideComponent = ({ setConfirmedRide,setLookingRides,confirmedRideDetails,createRide }) => {
  const vehicleImageSelection = (vehicleType) => {
    if(vehicleType === 'car'){
      return '/car.png'
    }
    if(vehicleType === 'moto'){
      return '/bike.png'
    }
    if(vehicleType === 'auto'){
      return '/auto.png'
    }
  }
  return (
    <div>
      <div className="flex justify-center mb-3 sm:mb-4">
        <RiArrowDownWideLine
          onClick={() => {
            setConfirmedRide(false);
          }}
          className="transition-colors cursor-pointer hover:text-gray-800"
          size={24}
          color="grey"
        />
      </div>

      {/* Title - Responsive text sizing */}
      <h3 className="mb-4 text-xl font-bold text-center sm:mb-5 sm:text-2xl md:text-3xl sm:text-left">
        Confirm Your Ride
      </h3>
      <div className="flex flex-col items-center justify-center gap-2 ">
        <img className="h-40 pb-5 mx-auto" src={vehicleImageSelection(confirmedRideDetails.vehicleType)} alt="vehicle_img" />
        <div className="flex flex-col w-full gap-3 mt-5">
          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <RiUserLocationFill size={45} />
            <div>
              <h3 className="text-sm font-medium">{confirmedRideDetails.pickup}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <TiLocation size={45} />
            <div>
              <h3 className="text-sm font-medium">{confirmedRideDetails.destination}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 ">
            <IoMdCash size={30} />
            <div>
              <h3 className="text-base font-medium">₹{confirmedRideDetails.fare[confirmedRideDetails.vehicleType]}</h3>
              <p className="-mt-1 text-sm text-gray-600">Cash To Be Paid</p>
            </div>
          </div>
        </div>
        <button onClick={()=>{createRide(confirmedRideDetails.vehicleType)}} className="w-full p-3 mt-5 font-semibold text-white rounded-lg bg-gray-950">
          Confirm
        </button>
      </div>
    </div>
  );
};

export default ConfirmedRideComponent;
