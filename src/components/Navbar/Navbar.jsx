import React from "react";
import logoImg from "../../assets/logo.png";
import { FaGithub } from "react-icons/fa";
import { NavLink } from "react-router";

const Navbar = () => {
  const link = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 underline underline-offset-4 font-semibold"
              : "text-black hover:text-blue-400"
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/app"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 underline underline-offset-4 font-semibold"
              : "text-black hover:text-blue-400"
          }
        >
          App
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/installation"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 underline underline-offset-4 font-semibold"
              : "text-black hover:text-blue-400"
          }
        >
          Installation
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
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
            {link}
          </ul>
        </div>
        <div className="flex items-center space-x-1">
          <img className="w-[40px] h-[40px]" src={logoImg} alt="" />
          <a className="btn  text-xl text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
            {" "}
            HERO.IO
          </a>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{link}</ul>
      </div>
      <div className="navbar-end">
        <a className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
          <FaGithub />
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
