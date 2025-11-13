import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const LinkValidator = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  
  useEffect(() => {
    const verifyToken = async () => {
      try {
        const email = localStorage.getItem('resetEmail');
        if (!token) {
          toast.error('Invalid reset link');
          navigate('/forgot-password');
          return;
        }

        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/users/verify-reset-token`,
          { token:token, email:email } // Send both token and email
        );
        localStorage.removeItem('resetEmail');
        if (response.status === 200) {
          toast.success('Password reset verified. Please set your new password.');
          navigate('/reset-password',{state:{email:email}});
        }
      } catch (error) {
        console.error('Token verification failed:', error);
        
        toast.error(
          error.response?.data?.error || 
          'Invalid or expired reset link. Please request a new one.'
        );
        
        navigate('/forgot-password');
      }
    };

    verifyToken();
  }, [token, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <h2 className="text-lg font-medium text-gray-800">Verifying your reset link...</h2>
        <p className="text-gray-600 mt-2">Please wait while we validate your request</p>
      </div>
    </div>
  );
};

export default LinkValidator;