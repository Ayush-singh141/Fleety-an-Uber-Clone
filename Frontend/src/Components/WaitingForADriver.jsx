import React from "react";
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
const WaitingForADriver = ({ setWaitingForDrivers ,ride}) => {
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
            setWaitingForDrivers(false);
          }}
          className="transition-colors cursor-pointer hover:text-gray-800"
          size={24}
          color="grey"
        />
      </div>

      <div className="flex items-center justify-between">
        <img
          className="w-auto h-auto pb-5 -my-2 -ml-2 max-h-32 md:max-h-40 lg:max-h-48"
          src={vehicleImageSelection(ride?.captain.vehicle.vehicleType)}
          alt="car"
        />
        <div className="pr-2 text-right">
          <h2 className="text-lg font-medium capitalize">{ride?.captain.fullname.firstname+" "+ride?.captain.fullname.lastname}</h2>
          <h4 className="-mt-0 -mb-1 text-xl font-semibold">{ride?.captain.vehicle.plate}</h4>
          <p className="text-sm text-gray-600">{ride?.captain.vehicle.vehicleType}</p>
          <p className="text-base font-semibold text-black">Otp: {ride?.otp}</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 ">
        <div className="flex flex-col w-full gap-3 mt-5">
          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <RiUserLocationFill size={30} />
            <div>
              <h3 className="text-sm font-medium">{ride?.pickup}</h3>
              
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <TiLocation size={30} />
            <div>
              <h3 className="text-sm font-medium">{ride?.destination}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 ">
            <IoMdCash size={30} />
            <div>
              <h3 className="text-lg font-medium">₹{ride?.fare}</h3>
              <p className="-mt-1 text-sm text-gray-600">Cash To Be Paid</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingForADriver;
