import React, { useContext, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FaChevronDown } from "react-icons/fa";
import LocationSearchPanel from "../Components/LocationSearchPanel";
import { FaUser } from "react-icons/fa";
import { RiArrowDownWideLine, RiLogoutBoxLine } from "react-icons/ri";
import VehiclePanelComponent from "../Components/VehiclePanelComponent";
import ConfirmedRideComponent from "../Components/ConfirmedRideComponent";
import LookingForDrivers from "../Components/LookingForDrivers";
import WaitingForADriver from "../Components/WaitingForADriver";
import axios from "axios";
import { SocketContext } from "../Context/SocketContext";
import { userDataContext } from "../Context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import LiveTracking from "../Components/LiveTracking";
const Home = () => {
  const navigate = useNavigate();
  const { socket } = useContext(SocketContext);
  const { user } = useContext(userDataContext);
  const [pickUp, setpickUp] = useState("");
  const [destination, setdestination] = useState("");
  const [panelOpen, setpanelOpen] = useState(false);
  const [activeInput, setActiveInput] = useState(null); // 'pickup' or 'destination'
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const vehiclePanelRef = useRef(null);
  const [ConfirmedRide, setConfirmedRide] = useState(false);
  const confirmedRideRef = useRef(null);
  const [LookingRides, setLookingRides] = useState(false);
  const LookingRidesRef = useRef(null);
  const [WaitingForDrivers, setWaitingForDrivers] = useState(false);
  const WaitingForDriversRef = useRef(null);
  const [fares, setFares] = useState({
    auto: 0,
    car: 0,
    moto: 0,
  });
  const [confirmedRideDetails, setConfirmedRideDetails] = useState({
    pickup: "",
    destination: "",
    vehicleType: "",
    fare: 0,
  });
  const [ride, setRide] = useState(null);
  const submitHandler = async (e) => {
    e.preventDefault();
  };
  useEffect(() => {
    //console.log(user);
    if (!user) return;
    socket.emit("join", {
      userId: user._id,
      userType: "user",
    });
  }, [user]);

  useGSAP(() => {
    if (panelOpen) {
      gsap.to(panelRef.current, {
        height: "70%",
        padding: 20,
        display: "inline-block",
      });
      gsap.to(closeRef.current, {
        opacity: 1,
      });
    } else {
      gsap.to(panelRef.current, {
        height: "0%",
        padding: 0,
        display: "none",
      });
      gsap.to(closeRef.current, {
        opacity: 0,
      });
    }
  }, [panelOpen]);

  useGSAP(() => {
    if (vehiclePanel) {
      gsap.to(vehiclePanelRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(vehiclePanelRef.current, {
        translateY: "100%",
      });
    }
  }, [vehiclePanel]);

  useGSAP(() => {
    if (ConfirmedRide) {
      gsap.to(confirmedRideRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(confirmedRideRef.current, {
        translateY: "100%",
      });
    }
  }, [ConfirmedRide]);

  useGSAP(() => {
    if (LookingRides) {
      gsap.to(LookingRidesRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(LookingRidesRef.current, {
        translateY: "100%",
      });
    }
  }, [LookingRides]);

  useGSAP(() => {
    if (WaitingForDrivers) {
      gsap.to(WaitingForDriversRef.current, {
        translateY: 0,
      });
    } else {
      gsap.to(WaitingForDriversRef.current, {
        translateY: "100%",
      });
    }
  }, [WaitingForDrivers]);

  async function findTrip() {
    if (!pickUp || !destination) {
      return; // Don't proceed if either pickup or destination is empty
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/rides/get-fare`,
        {
          params: {
            pickup: pickUp,
            destination: destination,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      //console.log(response.data);
      setFares(response.data);
      setVehiclePanel(true);
      setpanelOpen(false);
      if (response.data && pickUp && destination) {
        setConfirmedRideDetails({
          ...confirmedRideDetails,
          fare: response.data,
          pickup: pickUp,
          destination: destination,
        });
      }
    } catch (error) {
      console.error("Error fetching fare:", error);
      // You might want to show an error message to the user here
    }
  }

  async function createRide(vehicleType) {
    if (!pickUp || !destination || !vehicleType) {
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/create-ride`,
        {
          pickup: pickUp,
          destination: destination,
          vehicleType: vehicleType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response.data);
      if (response.data) {
        setConfirmedRideDetails({
          ...confirmedRideDetails,
          fare: response.data,
        });
        setConfirmedRide(false);
        setLookingRides(true);
      }
    } catch (error) {
      console.error("Error creating ride:", error);
      // You might want to show an error message to the user here
    }
  }

  socket.on("ride-confirmed", (ride) => {
    setWaitingForDrivers(true);
    setLookingRides(false);
    setRide(ride);
  });
  socket.on("ride-started", (ride) => {
    setWaitingForDrivers(false);
    navigate("/riding", { state: { ride: ride } });
  });
  return (
    <div className="relative h-screen">
      <img
        className={`absolute ${panelOpen?"z-0":"z-10"}  w-24 left-1 top-1`}
        src="/public/text-img.png"
        alt="logo"
      />
      <Link
          to="/user/logout"
          className={`fixed flex items-center ${panelOpen?"z-0":"z-10"} justify-center w-10 h-10 p-1 bg-white rounded-full right-2 top-8`}
        >
          <RiLogoutBoxLine size={27} />
        </Link>
      <div className="w-screen h-screen">
          
          <LiveTracking />
    
      </div>
      <div className="absolute top-0 flex flex-col justify-end w-full h-screen">
        <div className="h-[30%] flex flex-col justify-center p-6 bg-white relative">
          <FaChevronDown
            ref={closeRef}
            onClick={() => {
              setpanelOpen(false);
            }}
            className="absolute opacity-0 top-5 right-4"
          />
          <h4 className="text-2xl font-semibold ">Find a fleet</h4>
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <input
              onClick={() => {
                setpanelOpen(true);
                setActiveInput("pickup");
              }}
              className="bg-[#eeeeee] px-12 py-2 text-lg rounded-lg w-full mb-3 mt-3"
              type="text"
              placeholder="Add a pick-up location"
              value={pickUp}
              onChange={(e) => {
                setpickUp(e.target.value);
                setActiveInput("pickup");
                setpanelOpen(true);
              }}
            />
            <input
              onClick={() => {
                setpanelOpen(true);
                setActiveInput("destination");
              }}
              className="bg-[#eeeeee] px-12 py-2 text-lg rounded-lg w-full"
              type="text"
              placeholder="Enter your destination"
              value={destination}
              onChange={(e) => {
                setdestination(e.target.value);
                setActiveInput("destination");
                setpanelOpen(true);
              }}
            />
          </form>
        </div>

        <div ref={panelRef} className="h-[0%] bg-white hidden">
          <button
            onClick={findTrip}
            className="relative px-4 py-2 ml-1 -mt-10 text-white bg-black rounded-lg -top-5"
            disabled={!pickUp || !destination}
          >
            Find a ride
          </button>
          <LocationSearchPanel
            vehiclePanel={vehiclePanel}
            setVehiclePanel={setVehiclePanel}
            setpanelOpen={setpanelOpen}
            searchQuery={activeInput === "pickup" ? pickUp : destination}
            setPickUp={setpickUp}
            setDestination={setdestination}
            isPickup={activeInput === "pickup"}
          />
        </div>
      </div>

      <div
        ref={vehiclePanelRef}
        className="fixed bottom-0 z-10 w-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <VehiclePanelComponent
          confirmedRideDetails={confirmedRideDetails}
          setConfirmedRideDetails={setConfirmedRideDetails}
          setVehiclePanel={setVehiclePanel}
          setConfirmedRide={setConfirmedRide}
          fares={fares}
        />
      </div>
      <div
        ref={confirmedRideRef}
        className="fixed bottom-0 z-10 w-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <ConfirmedRideComponent
          confirmedRideDetails={confirmedRideDetails}
          createRide={createRide}
          setConfirmedRide={setConfirmedRide}
          setLookingRides={setLookingRides}
        />
      </div>

      <div
        ref={LookingRidesRef}
        className="fixed bottom-0 z-10 w-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <LookingForDrivers
          setLookingRides={setLookingRides}
          confirmedRideDetails={confirmedRideDetails}
          fares={fares}
        />
      </div>

      <div
        ref={WaitingForDriversRef}
        className="fixed bottom-0 z-10 w-full px-2 py-3 translate-y-full bg-white sm:px-4 md:px-6 sm:py-4"
      >
        <WaitingForADriver
          ride={ride}
          setWaitingForDrivers={setWaitingForDrivers}
        />
      </div>
    </div>
  );
};

export default Home;
