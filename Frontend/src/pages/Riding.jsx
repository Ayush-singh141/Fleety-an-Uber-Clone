import React from "react";
import { RiArrowDownWideLine } from "react-icons/ri";
import { TiLocation } from "react-icons/ti";
import { RiUserLocationFill } from "react-icons/ri";
import { IoMdCash } from "react-icons/io";
import { GoHomeFill } from "react-icons/go";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { SocketContext } from "../Context/SocketContext";
import { useContext,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../Components/LiveTracking";
const Riding = () => {
  const location = useLocation();
  const ride = location.state?.ride;
  const {socket} = useContext(SocketContext);
  const navigate = useNavigate();
  useEffect(() => {
  if (!socket) return;

  const handleRideEnd = () => {
    navigate('/home');
  };

  socket.on('ride-ended', handleRideEnd);

  return () => {
    socket.off('ride-ended', handleRideEnd);
  };
}, [socket, navigate]);

  return (
    <div className="h-screen">
        {/* <Link to="/home" className="fixed flex items-center justify-center w-10 h-10 p-1 bg-white rounded-full right-2 top-2">
        <GoHomeFill size={25} />
        </Link> */}
      <div className="h-1/2">
      <LiveTracking/>
      </div>
      <div className="flex flex-col justify-between p-3 h-1/2">
      <div>
        <div className="flex items-center justify-between">
          <img
            className="w-auto h-auto pb-5 -my-2 -ml-2 max-h-32 md:max-h-40 lg:max-h-48"
            src="/car.png"
            alt="car"
          />
          <div className="text-right">
            <h2 className="text-lg font-medium capitalize">{ride?.captain.fullname.firstname+" "+ride?.captain.fullname.lastname}</h2>
            <h4 className="-mt-0 -mb-1 text-xl font-semibold">{ride?.captain.vehicle.plate}</h4>
            <p className="text-sm text-gray-600">{ride?.captain.vehicle.vehicleType}</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 ">
          <div className="flex flex-col w-full gap-3 mt-5">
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
        
        <button className="w-full p-3 mt-2 text-xs font-semibold text-white rounded-lg bg-gray-950">You will be riderected to the home page when the captain finishes the ride after you pay</button>
      </div>
    </div>
  );
};

export default Riding;
