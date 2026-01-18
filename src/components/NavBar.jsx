import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white flex  sm:justify-between">
      <div className="hidden sm:flex">
        <Link to="/" className="font-extrabold">
          Student Canteen
        </Link>
      </div>
      <div className="flex w-full justify-between sm:space-x-4 sm:w-fit">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${isActive ? "underline font-bold" : "hover:underline"} sm:hidden`
          }
        >
          Snacks
        </NavLink>
        <NavLink
          to="/students"
          className={({ isActive }) =>
            isActive ? "underline font-bold" : "hover:underline"
          }
        >
          Students
        </NavLink>
        <NavLink
          to="/create-student"
          className={({ isActive }) =>
            isActive ? "underline font-bold" : "hover:underline"
          }
        >
          Create Student
        </NavLink>
        <NavLink
          to="/add-snacks"
          className={({ isActive }) =>
            isActive ? "underline font-bold" : "hover:underline"
          }
        >
          Add Snacks
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
