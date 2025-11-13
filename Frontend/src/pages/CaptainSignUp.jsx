import React, { useContext, useState } from "react";
import { Eye, EyeOff } from "react-feather";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import  { captainDataContext } from "../Context/CaptainContext";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
const CaptainSignUp = () => {
  const location = useLocation();
  const email = location.state.email;
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [Email, setEmail] = useState(email);
  const [fullname, setFullname] = useState({
    firstname: "",
    lastname: "",
  });
  
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  const {setCaptain} = useContext(captainDataContext);
  const navigate = useNavigate();


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    const newCaptainData = {
      fullname: {
        firstname: fullname.firstname,
        lastname: fullname.lastname,
      },
      email: Email,
      password: password,
      vehicle:{
        color:vehicleColor,
        plate:vehiclePlate,
        capacity:vehicleCapacity,
        vehicleType:vehicleType
      }
    };
    
    // console.log(newCaptainData);
    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`,newCaptainData);
      if(response.status === 201){
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem('token',data.token);
        navigate('/captain-home');
      }
    } catch (error) {
      toast.error('Invalid Details');
      console.error(error.message);
    }


    setEmail("");
    setPassword("");
    setFullname({
      firstname: "",
      lastname: "",
    });
    setVehicleColor("");
    setVehiclePlate("")
    setVehicleCapacity("");
    setVehicleType("");
  };
  

  return (
    <div className="flex flex-col justify-between min-h-screen overflow-hidden bg-white md:flex md:items-center md:justify-center">
      <div className="w-full mb-0 md:max-w-md lg:max-w-lg">
        {/* Logo - responsive sizing and positioning */}
        <img
          className="mt-0 ml-2 w-28 md:w-32 lg:w-40 md:mx-auto md:mt-0 md:mb-5"
          src="/fleety-captain-logo.png"
          alt="fleety-logo"
        />

        {/* Form container with responsive padding */}
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="p-6 md:p-8 lg:p-10"
        >
          <h3 className="mb-3 text-lg font-medium md:text-2xl lg:text-3xl">
            What's your name?
          </h3>
          <div className="flex w-full gap-1">
            <input
              required
              className="w-1/2 px-4 py-3 md:py-3.5 text-base md:text-lg mb-4 bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              type="text"
              placeholder="first name"
              value={fullname.firstname}
              onChange={(e) => {
                setFullname({ ...fullname, firstname: e.target.value });
              }}
            />
            <input
              required
              className="w-1/2 px-4 py-3 md:py-3.5 text-base md:text-lg mb-4 bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              type="text"
              placeholder="last name"
              value={fullname.lastname}
              onChange={(e) => {
                setFullname({ ...fullname, lastname: e.target.value });
              }}
            />
          </div>
          <h3 className="mb-3 text-lg font-medium md:text-2xl lg:text-3xl">
            What's your email?
          </h3>
          <input
            className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg mb-6 bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
            required
            type="email"
            name="email-input"
            id="email-id"
            placeholder="email@example.com"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative mb-8">
            <h3 className="mb-3 text-lg font-medium md:text-2xl lg:text-3xl">
              Enter your password
            </h3>
            <input
              className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black pr-12"
              required
              type={showPassword ? "text" : "password"}
              name="password-input"
              id="password-id"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-[48px] lg:top-[56px] p-2 text-gray-500 hover:text-black focus:outline-none"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <h3 className="mb-3 text-lg font-medium md:text-2xl lg:text-3xl">
            Vehicle Details
          </h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <input
                required
                className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                type="text"
                placeholder="Vehicle Color"
                value={vehicleColor}
                onChange={(e) => setVehicleColor(e.target.value)}
              />
            </div>
            <div>
              <input
                required
                className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                type="text"
                placeholder="Vehicle Plate"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <input
                required
                className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                type="number"
                placeholder="Vehicle Capacity"
                value={vehicleCapacity}
                onChange={(e) => setVehicleCapacity(e.target.value)}
              />
            </div>
            <div>
              <select
                required
                className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value=""> Vehicle Type</option>
                <option value="car">Car</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-4 py-3 md:py-3.5 text-lg font-semibold text-white transition-all bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black mb-4"
          >
            Sign Up
          </button>
          <p className="font-medium text-center">
            Already Registered As A Captain?{" "}
            <Link to="/captain-login" className="text-blue-500 ">
              Login Here
            </Link>
          </p>
        </form>
      </div>
      <div className="mb-6 text-xs text-center lg:text-base">
        <p className="leading-tight">
          By proceeding, you agree to our{" "}
          <Link to="/terms" className="text-blue-500 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-blue-500 hover:underline">
            Privacy Policy
          </Link>{" "}
          and consent to receive marketing communications via email.
        </p>
      </div>
    </div>
  );
};

export default CaptainSignUp;
