import React from 'react'
import { IoMdTime } from "react-icons/io";
import { IoSpeedometerOutline } from "react-icons/io5";
import { LuNotepadText } from "react-icons/lu";
import { captainDataContext } from '../Context/CaptainContext';
import { useContext } from 'react';
const CaptainDetails = () => {
  const {captain} = useContext(captainDataContext);
  
  return (
    <div className="p-4 bg-white shadow-lg md:p-6 h-1/3 rounded-t-3xl">
        {/* Profile and Earnings Row */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center space-x-3 md:space-x-4">
            <img
              className="object-cover w-12 h-12 border-2 border-gray-200 rounded-full md:w-14 md:h-14"
              src={`https://avatar.iran.liara.run/username?username=${captain.fullname.firstname}`}
              alt="user-profile-pic"
            />
            <div>
              <h4 className="text-lg font-semibold text-gray-800 capitalize md:text-xl">
                {captain.fullname.firstname}
              </h4>
              <p className="text-xs text-gray-500 md:text-sm">Online</p>
            </div>
          </div>
          <div className="px-3 py-2 text-center border border-gray-200 rounded-lg bg-gray-50 md:px-4 md:py-3">
            <h4 className="text-lg font-bold text-gray-900 md:text-xl">
              ₹295.50
            </h4>
            <p className="text-xs text-gray-600 md:text-sm">Earned</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <div className="flex flex-col items-center justify-center p-3 transition-colors border border-gray-200 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
            <IoMdTime size={24} className="mb-1 text-gray-700 md:mb-2" />
            <h5 className="text-base font-medium text-gray-900 md:text-lg">
              10.5
            </h5>
            <p className="text-xs text-center text-gray-600 md:text-sm">
              Hours Online
            </p>
          </div>
          <div className="flex flex-col items-center justify-center p-3 transition-colors border border-gray-200 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
            <IoSpeedometerOutline
              size={24}
              className="mb-1 text-gray-700 md:mb-2"
            />
            <h5 className="text-base font-medium text-gray-900 md:text-lg">
              10.5
            </h5>
            <p className="text-xs text-center text-gray-600 md:text-sm">
              Kms Travelled
            </p>
          </div>
          <div className="flex flex-col items-center justify-center p-3 transition-colors border border-gray-200 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
            <LuNotepadText size={24} className="mb-1 text-gray-700 md:mb-2" />
            <h5 className="text-base font-medium text-gray-900 md:text-lg">
              10k
            </h5>
            <p className="text-xs text-center text-gray-600 md:text-sm">
              Reviews
            </p>
          </div>
        </div>
      </div>
  )
}

export default CaptainDetails