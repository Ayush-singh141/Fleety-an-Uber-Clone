import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Add event listener on component mount
    window.addEventListener("resize", handleResize);

    // Clean up on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Dynamic background based on screen size */}
      <img
        className="absolute inset-0 w-full h-full bg-center lg:object-cover -z-10"
        src={
          isMobile
            ? "/bg-img.png"
            : "https://wallpapers.com/images/featured/lo-fi-mvqzjym6ie17firw.jpg"
        }
        alt="Home-page-img"
      />

      {/* Main content container */}
      <div className="flex flex-col justify-between min-h-screen">
        {/* Logo */}
        <img
          className="w-24 mt-4 ml-2 md:w-32 lg:w-40 md:ml-4 lg:ml-6"
          src="/text-img.png"
          alt="fleety-logo"
        />

        {/* Content section */}
        <div className="px-5 py-8 pb-10 bg-white shadow-lg rounded-t-3xl">
          <h2 className="mb-4 text-xl font-bold sm:text-2xl md:text-3xl">
            Get Started With Fleetly
          </h2>
          <Link to="/login" className="flex items-center justify-center w-full py-3 text-sm font-medium text-white transition-colors duration-300 bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black sm:text-base md:text-lg">
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
