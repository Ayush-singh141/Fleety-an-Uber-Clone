import React from 'react'
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
const RidePopUp = ({setpopUp,setConfirmedpopUp,ride,confirmRide}) => {
    
  return (
    <div>
      <div className="flex justify-center mb-3 sm:mb-4">
        <RiArrowDownWideLine
          onClick={() => {
            setpopUp(false);
          }}
          className="transition-colors cursor-pointer hover:text-gray-800"
          size={24}
          color="grey"
        />
      </div>

      {/* Title - Responsive text sizing */}
      <h3 className="mb-2 text-xl font-bold text-center sm:mb-5 sm:text-2xl md:text-3xl sm:text-left">
        New Ride Available!
      </h3>
      <div className='flex items-center justify-between px-2 py-2 bg-yellow-400 rounded-md'>
        <div className='flex items-center gap-5'>
            <img className='object-cover ml-1 rounded-full w-14 h-14' src="/public/bg-img.png" alt="user-profile-pic" />
            <h2 className='text-xl font-medium'>{ride?.user.fullname.firstname+" "+ride?.user.fullname.lastname}</h2>
            
        </div>
        <h5 className='text-lg font-semibold'>2.2 KM</h5>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 ">
        
        <div className="flex flex-col w-full gap-3 mt-5">
          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <RiUserLocationFill size={30} />
            <div>
              <p className="-mt-1 text-sm text-gray-600">{ride?.pickup}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <TiLocation size={30} />
            <div>
              <p className="-mt-1 text-sm text-gray-600">{ride?.destination}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 ">
            <IoMdCash size={30} />
            <div>
              <h3 className="text-lg font-medium">₹{ride?.fare}</h3>
              <p className="-mt-1 text-sm text-gray-600">Cash Being Paid</p>
            </div>
          </div>
        </div>
        <button onClick={()=>{
          setConfirmedpopUp(true);
          setpopUp(false);
          confirmRide();
        }} className="w-full p-3 mt-5 font-semibold text-white rounded-lg bg-gray-950">
          Accept
        </button>
        <button 
        onClick={()=>{
            setpopUp(false);
        }}
        className="w-full p-3 mt-2 font-semibold text-white bg-red-600 rounded-lg">
          Ignore
        </button>
      </div>
    </div>
  )
}

export default RidePopUp