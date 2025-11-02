import React from "react";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-10">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
