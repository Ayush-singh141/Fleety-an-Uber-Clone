import React, { useState } from 'react';
import EmailOTPRequest from '../Components/EmailOTPRequest';
import OTPVerification from '../Components/OTPVerification';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const CaptainForgotPassOtpFlow = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [showOTPScreen, setShowOTPScreen] = useState(false);

  const handleEmailSubmit = async(submittedEmail) => {
    setEmail(submittedEmail);
    setShowOTPScreen(true);
    const response = axios.post(`${import.meta.env.VITE_BASE_URL}/captains/send-otp`,{
        email: submittedEmail
    })
    if(response.status === 200){
        toast.success(`OTP sent to: ${submittedEmail}`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
              });
        setShowOTPScreen(true);
    }
    
  };

  const handleOTPSubmit = async(otp) => {
    // Verify OTP with your backend
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/verify-otp`,{
        email: email,
        otp:otp
    })

    if(response.status === 200){
        toast.success(`OTP Verified`, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
              });
        navigate("/captain-forgot-password",{state:{email:email}});
    }
    
    // On success, you would typically redirect or update state
  };

  const handleResendOTP = () => {
    console.log('Resending OTP to:', email);
    // Call your API to resend OTP
  };

  const handleGoBack = () => {
    setShowOTPScreen(false);
  };

  return (
    <>
      {!showOTPScreen ? (
        <EmailOTPRequest onEmailSubmit={handleEmailSubmit} />
      ) : (
        <OTPVerification
          email={email}
          onOTPSubmit={handleOTPSubmit}
          onGoBack={handleGoBack}
          resendOTP={handleResendOTP}
        />
      )}
    </>
  );
};

export default CaptainForgotPassOtpFlow;