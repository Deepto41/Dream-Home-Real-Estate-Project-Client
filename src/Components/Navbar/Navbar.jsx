import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <li className="font-medium text-md mr-2">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="font-medium text-md  mr-2">
        <NavLink to="/allproperties"> All properties</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-gray-600 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>

        <NavLink to="/">
          <div className="flex  items-center">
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
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end">

        <button className="btn bg-[#F9B233] text-white mr-2">
          <NavLink to="/regester">Regester</NavLink>
        </button>

        <button className="btn bg-[#00B3F3] text-white">
          <NavLink to="/login">Login</NavLink>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
