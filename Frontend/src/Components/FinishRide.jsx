import React from "react";
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const FinishRide = (props) => {
  const navigate = useNavigate();
  async function endhandler() {
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`,{
      rideId: props.ride._id
    },{
      headers:{
        Authorization: `bearer ${localStorage.getItem('token')}`
      }
    });
    if(response.status === 200){
      props.setFinishpopUp(false);
      navigate('/captain-home')
    }
  }
  // const ridedata = ride;
  // console.log(ride);
  return (
    <div>
      <div className="flex justify-center z-10 mb-3 sm:mb-4">
        <RiArrowDownWideLine
          onClick={() => {
            props.setFinishpopUp(false);
          }}
          className="transition-colors cursor-pointer hover:text-gray-800"
          size={24}
          color="grey"
        />
      </div>

      {/* Title - Responsive text sizing */}
      <h3 className="mb-2 text-xl font-bold text-center sm:mb-5 sm:text-2xl md:text-3xl sm:text-left">
        Complete This Ride
      </h3>
      <div className="flex items-center justify-between px-2 py-2 border-2 border-yellow-400 rounded-md">
        <div className="flex items-center gap-5">
          <img
            className="object-cover ml-1 rounded-full w-14 h-14"
            src="/public/bg-img.png"
            alt="user-profile-pic"
          />
          <h2 className="text-xl font-medium capitalize">{props.ride?.user.fullname.firstname+" "+props.ride?.user.fullname.lastname}</h2>
        </div>
        
      </div>
      <div className="flex flex-col items-center justify-center gap-2 ">
        <div className="flex flex-col w-full gap-3 mt-5">
          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <RiUserLocationFill size={30} />
            <div>
              <h3 className="text-sm font-medium">{props.ride?.pickup}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 border-b-2">
            <TiLocation size={30} />
            <div>
              <h3 className="text-sm font-medium">{props.ride?.destination}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-1 ">
            <IoMdCash size={30} />
            <div>
              <h3 className="text-lg font-medium">₹{props.ride?.fare}</h3>
              <p className="-mt-1 text-sm text-gray-600">Cash Being Paid</p>
            </div>
          </div>
        </div>

        <div className="fixed w-[90vw] bottom-10">
          <button
          onClick={endhandler}
            // to="/captain-home"
            className="block w-full p-3 mt-5 text-lg font-semibold text-center text-white rounded-lg bg-gray-950"
          >
            Finish Ride
          </button>
          <p className="mt-5 -mb-5 text-xs text-center">
            Please <span className="text-red-500">confirm payment</span> receipt
            before clicking the finish ride button.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinishRide;
