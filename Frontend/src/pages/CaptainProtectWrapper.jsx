import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { captainDataContext } from "../Context/CaptainContext";
import axios from "axios";

const CaptainProtectWrapper = ({ children }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const { setCaptain, isLoading, setIsLoading } = useContext(captainDataContext);

  useEffect(() => {
    const verifyCaptain = async () => {
      if (!token) {
        navigate("/captain-login");
        return;
      }

      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Optional: Check if response really confirms it's a captain
        if (res.status === 200 && res.data?.captain) {
          setCaptain(res.data.captain);
          setIsLoading(false);
        } else {
          throw new Error("Not a captain");
        }
      } catch (err) {
        console.error("Captain authentication failed:", err);
        localStorage.removeItem("token");
        navigate("/captain-login");
      }
    };

    verifyCaptain();
  }, [navigate, setCaptain, setIsLoading, token]);

  if (isLoading) return <div>Loading...</div>;

  return <>{children}</>;
};

export default CaptainProtectWrapper;
