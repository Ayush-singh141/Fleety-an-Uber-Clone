import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiArrowLeft, FiMail, FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const ForgotPassword = () => {
    const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const onBackToLogin = ()=>{
    navigate('/login');
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Simulate API call
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/forgot-password`,{
        email:email
      })
      localStorage.setItem("resetEmail", email);
      // Show success message
      toast.success(
        <div className="flex items-start">
          <FiCheckCircle className="mr-2 mt-0.5 text-green-500" />
          <div>
            <p className="font-medium">Reset link sent</p>
            <p className="text-sm text-gray-600">
              Check {email} for instructions
            </p>
          </div>
        </div>,
        {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: false,
          className: "!bg-white !text-gray-800 !shadow-md !rounded-lg !p-3",
        }
      );

      setIsSubmitted(true);
    } catch (error) {
        console.error(error)
      toast.error("Failed to send reset link or user was not found. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm">
      <div className="mb-6 flex items-center">
        <button
          onClick={onBackToLogin}
          className="p-2 rounded-full hover:bg-gray-100 mr-2"
        >
          <FiArrowLeft className="text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Forgot Password</h2>
      </div>

      {!isSubmitted ? (
        <>
          <p className="text-gray-600 mb-6">
            Enter the email associated with your account and we'll send you a
            link to reset your password.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white ${
                isLoading ? "bg-gray-400" : "bg-black hover:bg-gray-800"
              }`}
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        </>
      ) : (
        <div className="text-center py-8">
          <FiCheckCircle className="mx-auto text-4xl text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Check your email
          </h3>
          <p className="text-gray-600 mb-6">
            We've sent a password reset link to{" "}
            <span className="font-semibold">{email}</span>
          </p>
          <button
            onClick={onBackToLogin}
            className="text-sm font-medium text-black hover:text-gray-700"
          >
            Back to login
          </button>
        </div>
      )}
    </div>
  );
};

export default ForgotPassword;
