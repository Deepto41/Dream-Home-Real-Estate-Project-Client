import React from "react";
import { NavLink } from "react-router";

const Logo = () => {
  return (
    <div>
      <NavLink to="/">
        <div className="flex  items-center h-10 px-0 mx-0 bg-gray-200">
          <div>
            <img
              className="w-30"
              src="/dream-home-abstract-house-real-estate-emblem-logo-design-vector-removebg-preview.png"
              alt=""
            />
          </div>
          <div>
            <h2 className="lg:text-xl lg:font-bold lg:pr-4">
              <span className="text-[#00B3F3]">Dream </span>
              <span className="text-[#F9B233]">Home</span>
            </h2>
          </div>
        </div>
      </NavLink>
    </div>
  );
};

export default Logo;
