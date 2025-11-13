import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../Context/UserContext";
import axios from "axios";

const UserProtectWrapper = ({ children }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const { setUser } = useContext(userDataContext);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 200 && res.data?.user) {
          setUser(res.data.user);
          setIsLoading(false);
        } else {
          throw new Error("Invalid user");
        }
      } catch (err) {
        console.error("User authentication failed:", err);
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    verifyUser();
  }, [navigate, setUser, token]);

  if (isLoading) return <div>Loading.....</div>;
  
  return <>{children}</>;
};

export default UserProtectWrapper;
