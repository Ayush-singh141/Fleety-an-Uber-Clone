import React, { useContext, useState } from "react";
import { Eye, EyeOff } from "react-feather";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import { captainDataContext } from "../Context/CaptainContext";
import { toast } from "react-toastify";
const CaptainLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [Email, setEmail] = useState("")
  //const [UserData, setUserData] = useState({})
  
  const {setCaptain} = useContext(captainDataContext);
  const navigate = useNavigate();


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const submitHandler = async(e)=>{
    e.preventDefault()
    const newCaptainData = {
      email:Email,
      password:password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`,newCaptainData);
      if(response.status === 200){
        setCaptain(response.data.captain);
        localStorage.setItem('token',response.data.token);
        navigate('/captain-home')
      }
    } catch (error) {
      toast.error("Email or Password is Incorrect!");
      console.error(error.message)
    }
    
    setEmail("");
    setPassword("");
  }
  return (
    <div className="flex flex-col justify-between min-h-screen overflow-hidden bg-white md:flex md:items-center md:justify-center">
      <div className="w-full md:max-w-md lg:max-w-lg">
        {/* Logo - responsive sizing and positioning */}
        <img
          className="mt-0 ml-2 w-28 md:w-32 lg:w-40 md:mx-auto md:mt-0 md:mb-5"
          src="/fleety-captain-logo.png"
          alt="fleety-logo"
        />
        
        {/* Form container with responsive padding */}
        <form onSubmit={(e)=>{submitHandler(e)}} className="p-6 md:p-8 lg:p-10">
          <h3 className="mb-3 text-xl font-medium md:text-2xl lg:text-3xl">What's your email?</h3>
          <input
            className="w-full px-4 py-3 md:py-3.5 text-base md:text-lg mb-6 bg-[#eeeeee] border rounded-lg placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
            required
            type="email"
            name="email-input"
            id="email-id"
            placeholder="email@example.com"
            value={Email}
            onChange={(e)=>setEmail(e.target.value)}
          />
          
          <div className="relative mb-8">
            <h3 className="mb-3 text-xl font-medium md:text-2xl lg:text-3xl">Enter your password</h3>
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
            <p className="font-medium text-right mt-2"> <Link to='/captain-forgot-pass-otp' className="text-blue-500 ">Forgot Password?</Link></p>
          </div>
          
          <button 
            type="submit"
            className="w-full px-4 py-3 md:py-3.5 text-lg font-semibold text-white transition-all bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black mb-4"
          >
            Login
          </button>
         <p className="font-medium text-center">Join A Fleet?  <Link to="/captain-verification" className="text-blue-500 ">Register as a Captain</Link></p>

          
        </form>
        
      </div>
      <div className="mt-6 text-center">
            <Link
            to="/login"
              type="button"
              className="flex justify-center m-auto w-[90%] lg:w-[440px] mb-10 px-4 py-3 md:py-3.5 text-lg font-semibold text-black transition-all bg-orange-400  rounded-lg hover:bg-orange-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Sign in as User
            </Link>
          </div>
    </div>
  );
}

export default CaptainLogin