import React, { useContext, useState } from "react";
import { Eye, EyeOff } from "react-feather";
import { Link,useNavigate } from "react-router-dom";
import { userDataContext } from "../Context/UserContext";
import axios from "axios";
import { toast } from 'react-toastify';

const UserLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [Email, setEmail] = useState("")
  const [UserData, setUserData] = useState({})
  const navigate = useNavigate();
  const {setUser} = useContext(userDataContext);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const submitHandler = async(e)=>{
    e.preventDefault()
    const newUserData = {...UserData}
    newUserData.email = Email;
    newUserData.password = password;
     setUserData(newUserData);
    console.log(newUserData);
    
    try{const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`,newUserData)
    if(response.status === 200){
      setUser(response.data.user);
      localStorage.setItem('token',response.data.token);
      navigate('/home')
    }}catch(err){
      
        toast.error("Email or Password is Incorrect!");
      
    }

    setEmail("");
    setPassword("");
  }
  return (
    <div className="flex flex-col justify-between min-h-screen overflow-hidden bg-white md:flex md:items-center md:justify-center">
      <div className="w-full md:max-w-md lg:max-w-lg">
        {/* Logo - responsive sizing and positioning */}
        <img
          className="mt-4 ml-2 w-28 md:w-32 lg:w-36 md:mx-auto md:mt-0 md:mb-5"
          src="/text-img.png"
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
            <p className="font-medium text-right mt-2"> <Link to='/forgot-password' className="text-blue-500 ">Forgot Password?</Link></p>
          </div>
          
          <button 
            type="submit"
            className="w-full px-4 py-3 md:py-3.5 text-lg font-semibold text-white transition-all bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black mb-4"
          >
            Login
          </button>
         <p className="font-medium text-center">New Here?  <Link to="/verification" className="text-blue-500 ">Create a new Account</Link></p>

          
        </form>
        
      </div>
      <div className="mt-6 text-center">
            <Link
            to="/captain-login"
              type="button"
              className="flex justify-center m-auto w-[90%] lg:w-[440px] mb-10 px-4 py-3 md:py-3.5 text-lg font-semibold text-black transition-all bg-green-500  rounded-lg hover:bg-green-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Sign in as Captain
            </Link>
          </div>
    </div>
  );
};

export default UserLogin;