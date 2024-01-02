import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import closeSign from "../assets/cross.svg";
import SearchBar from "./SearchBar";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="flex justify-center items-center w-full  px-6 py-3  text-white bg-white border shadow-md  border-white/80 bg-opacity-80 backdrop-blur-2xl backdrop-saturate-200">
      <div className="flex flex-wrap items-center text-blue-gray-900 ">
        <a
          href="/"
          className="mr-4 block cursor-pointer py-1.5 font-sans text-base font-semibold leading-relaxed tracking-normal text-inherit antialiased  md:text-[25px]"
        >
          Ricky & Morty
        </a>
        {/* <button
          className="relative ml-auto h-6 max-h-[40px] w-6 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase text-inherit transition-all hover:bg-transparent focus:bg-transparent active:bg-transparent disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none lg:hidden"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 w-6 h-6">
            {isOpen ? (
              <img src={closeSign} alt="close" className="w-full" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
                className="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                ></path>
              </svg>
            )}
          </span>
        </button>
        <div className={`w-full lg:w-fit lg:block  ${isOpen ? "" : " hidden"}`}>
          <ul className="flex flex-col gap-2 my-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
            <li className="block p-1 font-sans text-sm antialiased font-medium leading-normal text-blue-gray-900">
              <NavLink
                to="/"
                className={({ isActive }) => {
                  return `flex items-center transition-colors hover:text-blue-500 ${
                    isActive ? "text-blue-500" : "text-blue-gray-900"
                  }`;
                }}
              >
                Home
              </NavLink>
            </li>
            <li className="block p-1 font-sans text-sm antialiased font-medium leading-normal text-blue-gray-900">
              <NavLink
                to="/episode"
                className={({ isActive }) => {
                  return `flex items-center transition-colors hover:text-blue-500 ${
                    isActive ? "text-blue-500" : "text-blue-gray-900"
                  }`;
                }}
              >
                Episode
              </NavLink>
            </li>
            <li className="block p-1 font-sans text-sm antialiased font-medium leading-normal text-blue-gray-900">
              <NavLink
                to="/location"
                className={({ isActive }) => {
                  return `flex items-center transition-colors hover:text-blue-500 ${
                    isActive ? "text-blue-500" : "text-blue-gray-900"
                  }`;
                }}
              >
                Location
              </NavLink>
            </li>
          </ul>
        </div> */}
      </div>
    </nav>
  );
}

export default Navbar;
