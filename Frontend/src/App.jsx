import React from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignUp from "./pages/CaptainSignUp";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserProtectWrapper from "./pages/UserProtectWrapper";
import Logout from "./pages/Logout";
import CaptainProtectWrapper from "./pages/CaptainProtectWrapper";
import CaptainHome from "./pages/CaptainHome";
import CaptainLogout from "./pages/CaptainLogout";
import Riding from "./pages/Riding";
import CaptainRiding from "./pages/CaptainRiding";
import OTPFlow from "./pages/OTPFlow";
import OTPFlow2 from "./pages/OTPFlow2";
import ForgotPassword from "./pages/ForgetPassword";
import LinkValidator from "./Components/LinkValidator";
import ChangePassword from "./pages/ChangePassword";
import CaptainForgotPassword from "./pages/CaptainForgotPassword";
import CaptainForgotPassOtpFlow from "./pages/CaptainForgotPassOtpFlow";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-signup" element={<CaptainSignUp />} />
        <Route path='/verification' element={<OTPFlow/>}/>
        <Route path='/captain-verification' element={<OTPFlow2/>}/>
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path="/forgot-password/:token" element={<LinkValidator/>}/>
        <Route path='/reset-password'element={<ChangePassword/>}/>
        <Route path='/captain-forgot-pass-otp' element={<CaptainForgotPassOtpFlow/>}/>
        <Route path='/captain-forgot-password' element={<CaptainForgotPassword/>}/>
        <Route
          path="/riding"
          element={
            <UserProtectWrapper>
              <Riding />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/home"
          element={
            <UserProtectWrapper>
              <Home />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/user/logout"
          element={
            <UserProtectWrapper>
              <Logout />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/captain-home"
          element={
            <CaptainProtectWrapper>
              <CaptainHome />
            </CaptainProtectWrapper>
          }
        />
        <Route
          path="/captain/logout"
          element={
            <CaptainProtectWrapper>
              <CaptainLogout />
            </CaptainProtectWrapper>
          }
        />
        <Route
          path="/captain/riding"
          element={
            <CaptainProtectWrapper>
              <CaptainRiding/>
            </CaptainProtectWrapper>
          }
        />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
