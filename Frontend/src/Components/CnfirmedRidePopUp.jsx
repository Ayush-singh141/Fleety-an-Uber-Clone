import React, { useState } from "react";
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const CnfirmedRidePopUp = ({ setConfirmedpopUp, ride }) => {
  const navigate = useNavigate();
  const [Otp, setOtp] = useState("");
  const submitHandler = async (e) => {
    e.preventDefault();
    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/rides/start-ride`,
      {
        params: { rideId: ride._id, otp: Otp },
        headers: {
          Authorization: `bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (response.status === 200) {
      setConfirmedpopUp(false);
      navigate("/captain/riding",{state:{ride}});
    }
  };
  return (
    <div>
      <div className="flex justify-center mb-3 sm:mb-4">
        <RiArrowDownWideLine
          onClick={() => {
            setConfirmedpopUp(false);
          }}
          className="transition-colors cursor-pointer hover:text-gray-800"
          size={24}
          color="grey"
        />
      </div>

      {/* Title - Responsive text sizing */}
      <h3 className="mb-2 text-xl font-bold text-center sm:mb-5 sm:text-2xl md:text-3xl sm:text-left">
        Confirm This Ride To Start
      </h3>
      <div className="flex items-center justify-between px-2 py-2 border-2 border-yellow-400 rounded-md">
        <div className="flex items-center gap-5">
          <img
            className="object-cover ml-1 rounded-full w-14 h-14"
            src={`https://avatar.iran.liara.run/username?username=${ride?.user.fullname.firstname}`}
            alt="user-profile-pic"
          />
          <h2 className="text-xl font-medium capitalize">
            {ride?.user.fullname.firstname + " " + ride?.user.fullname.lastname}
          </h2>
        </div>
        <h5 className="text-lg font-semibold">2.2 KM</h5>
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
              <h3 className="text-lg font-medium">{ride?.fare}</h3>
              <p className="-mt-1 text-sm text-gray-600">Cash Being Paid</p>
            </div>
          </div>
        </div>

        <div className="fixed w-[90vw] bottom-10">
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <input
              value={Otp}
              type="text"
              className="bg-[#eeeeee] font-mono px-5 py-2 text-lg rounded-lg w-full mb-0 mt-3"
              placeholder="Enter OTP"
              onChange={(e) => {
                setOtp(e.target.value);
              }}
            />
            <button
              // to="/captain/riding"
              onClick={submitHandler}
              className="block w-full p-3 mt-5 font-semibold text-center text-white rounded-lg bg-gray-950"
            >
              Confirm
            </button>
            <button
              onClick={() => {
                setConfirmedpopUp(false);
              }}
              className="w-full p-3 mt-2 font-semibold text-white bg-red-600 rounded-lg"
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CnfirmedRidePopUp;
