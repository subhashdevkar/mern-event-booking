import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { UserRound } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    localStorage.getItem("token");
  }, []);

  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
      <div
        onClick={() => navigate("/")}
        className="text-2xl font-bold text-blue-600 cursor-pointer"
      >
        Event<span className="text-black">Booking</span>
      </div>

      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
        >
          <UserRound className="w-5 h-5" />
          Profile
        </Button>
        <Button
          variant="ghost"
          onClick={() => navigate("/bookings")}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
        >
          Bookings
        </Button>
        <Button
          variant="outline"
          className="px-5 py-2 rounded-full border border-gray-400 hover:bg-red-50 hover:text-red-600 transition"
          onClick={handleLogOut}
        >
          Logout
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
