import React, { useContext, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { RiLogoutBoxLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import LiveTracking from "../Components/LiveTracking";
import CaptainDetails from "../Components/CaptainDetails";
import RidePopUp from "../Components/RidePopUp";
import CnfirmedRidePopUp from "../Components/CnfirmedRidePopUp";
import { SocketContext } from "../Context/SocketContext";
import { captainDataContext } from "../Context/CaptainContext";
import { useEffect } from "react";
import axios from "axios";
const CaptainHome = () => {
  const [popUp, setpopUp] = useState(false);
  const PopUpRef = useRef();
  const [ConfirmedpopUp, setConfirmedpopUp] = useState(false);
  const ConfirmedpopUpRef = useRef();
  const { socket } = useContext(SocketContext);
  const { captain } = useContext(captainDataContext);
  const [ride, setride] = useState(null);
  useEffect(() => {
    if(!captain) return;
    socket.emit("join", {
      userId: captain._id,
      userType: "captain"
    });
    const updateLocation = () => {
      if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(position => {

              socket.emit('update-location-captain', {
                  userId: captain._id,
                  location: {
                      ltd: position.coords.latitude,
                      lng: position.coords.longitude
                  }
              })
          })
      }
  }

  const locationInterval = setInterval(updateLocation, 10000)
  updateLocation()
  }, []);

  socket.on('new-ride',(data)=>{
    //console.log(data);
    setride(data);
    setpopUp(true);
  });
  
  async function confirmRide(){
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/confirm-ride`,{
      rideId:ride._id,
      captainId:captain._id,
      
    },{
      headers:{
        Authorization:`bearer ${localStorage.getItem('token')}`
      }
    });
    setpopUp(false);
    setConfirmedpopUp(true)
  }

  useGSAP(() => {
    if (popUp) {
      gsap.to(PopUpRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(PopUpRef.current, {
        translateY: "100%",
      });
    }
  }, [popUp]);
  
  useGSAP(() => {
    if (ConfirmedpopUp) {
      gsap.to(ConfirmedpopUpRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(ConfirmedpopUpRef.current, {
        translateY: "100%",
      });
    }
  }, [ConfirmedpopUp]);
  return (
    <div className="h-screen">
      <div>
        <img
          className="fixed top-0 left-0 z-10 -mt-6 h-28"
          src="/public/fleety-captain-logo.png"
          alt="fleety-captain-logo"
        />
        <Link
          to="/captain/logout"
          className="fixed flex z-10 items-center justify-center w-10 h-10 p-1 bg-white rounded-full right-2 top-2"
        >
          <RiLogoutBoxLine size={27} />
        </Link>
      </div>
      <div className="h-2/3">
        <LiveTracking/>
      </div>
      <CaptainDetails/>
      <div
        ref={PopUpRef}
        className="fixed bottom-0 z-10 w-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <RidePopUp confirmRide={confirmRide} ride={ride} setConfirmedpopUp={setConfirmedpopUp} setpopUp={setpopUp}/>
      </div>
      <div
        ref={ConfirmedpopUpRef}
        className="fixed bottom-0 z-10 w-full h-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <CnfirmedRidePopUp ride={ride} setConfirmedpopUp={setConfirmedpopUp} setpopUp={setpopUp}/>
      </div>
    </div>
  );
};

export default CaptainHome;
