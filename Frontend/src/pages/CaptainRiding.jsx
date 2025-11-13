import React, { useEffect, useRef, useState } from "react";
import { RiLogoutBoxLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { RiArrowDownWideLine } from "react-icons/ri";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";
import FinishRide from "../Components/FinishRide";
import LiveTracking from "../Components/LiveTracking";
import LiveTrackingRiding from "../Components/LiveTrackingRiding ";
import axios from "axios";
const center = {
  lat: -3.745,
  lng: -38.523,
};
const CaptainRiding = () => {
  const location = useLocation();
  const ride = location.state?.ride;
  const [pickupCoords, setPickupCoords] = useState({
    lat: "",
    lng: "",
  });

  const [destinationCoords, setDestinationCoords] = useState({
    lat: "",
    lng: "",
  });
  const [currentPosition, setCurrentPosition] = useState(center);
  async function getCoords(address) {
    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/maps/get-coordinates`,
      {
        params: {
          address: address,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const coords = { lat: response.data.ltd, lng: response.data.lng };
    return coords;
  }
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition({
        lat: latitude,
        lng: longitude,
      });
    });

    const watchId = navigator.geolocation.watchPosition((position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition({
        lat: latitude,
        lng: longitude,
      });
    });

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);
  useEffect(() => {
    async function fetchCoordinates() {
      if (!ride?.pickup || !ride?.destination) return;

      const pickup = await getCoords(ride.pickup);
      const destination = await getCoords(ride.destination);

      setPickupCoords(pickup);
      setDestinationCoords(destination);
      //console.log(pickup,destination);
    }

    fetchCoordinates();
  }, [ride]);

  //console.log(rideData);

  const [FinishpopUp, setFinishpopUp] = useState(false);
  const FinishpopUpRef = useRef();
  useGSAP(() => {
    if (FinishpopUp) {
      gsap.to(FinishpopUpRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(FinishpopUpRef.current, {
        translateY: "100%",
      });
    }
  }, [FinishpopUp]);

  return (
    <div className="h-screen">
      <div>
        <img
          className="fixed top-0 z-10 left-0 -mt-6 h-28"
          src="/public/fleety-captain-logo.png"
          alt="fleety-captain-logo"
        />
        <Link
          to="/captain/logout"
          className="fixed flex z-10 items-center justify-center w-10 h-10 p-1 bg-white rounded-full right-1 top-14"
        >
          <RiLogoutBoxLine size={25} />
        </Link>
      </div>
      <div className="h-4/5">
        <LiveTrackingRiding
          captainLat={currentPosition.lat}
          captainLng={currentPosition.lng}
          pickup={pickupCoords}
          destination={destinationCoords}
          updateInterval={8000} // Slower updates to reduce timeout issues
          autoRecenter={true}
        />
      </div>
      <div className="flex flex-col items-center justify-center bg-white h-1/5">
        <div
          onClick={() => {
            setFinishpopUp(true);
          }}
          className="flex justify-center -mt-2 -mb-4"
        >
          <RiArrowDownWideLine
            onClick={() => {}}
            className="text-black transition-colors rotate-180 cursor-pointer hover:text-gray-800"
            size={30}
            color="black"
          />
        </div>
        <div className="flex items-center justify-between gap-4 p-4">
          <button
            onClick={() => {
              setFinishpopUp(true);
            }}
            className="w-[50vw] p-3 mt-2 font-semibold text-center text-white rounded-lg  bg-gray-950"
          >
            Finish Ride
          </button>
        </div>
      </div>
      <div
        ref={FinishpopUpRef}
        className="fixed bottom-0 z-10 w-full h-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <FinishRide ride={ride} setFinishpopUp={setFinishpopUp} />
      </div>
    </div>
  );
};

export default CaptainRiding;
