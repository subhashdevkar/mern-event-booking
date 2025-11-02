import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { UserRound } from "lucide-react";

const Navbar = () => {
  const [isAuth, setIsAuth] = useState(false);
  const navigate = useNavigate();
  const handleLogOut = () => {
    localStorage.removeItem("token");
    setIsAuth(false);

    navigate("/login");
  };
  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem("token"));
    if (auth) {
      setIsAuth(true);
    }
  }, []);
  return (
    <div className="flex justify-between ">
      <div>EventBooking</div>
      <div>
        {isAuth ? (
          <>
            <Button
              variant="ghost"
              className="px-5  rounded-full bg-[#EFEFEF]  text-black cursor-pointer"
            >
              <UserRound />
            </Button>
            <Button
              variant="outline"
              className="px-5  rounded-full bg-white text-black cursor-pointer"
              onClick={handleLogOut}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="ghost"
              className="px-5  rounded-full bg-[#EFEFEF]  text-black cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/register")}
              className="px-5  rounded-full bg-white text-black cursor-pointer"
            >
              Register
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
