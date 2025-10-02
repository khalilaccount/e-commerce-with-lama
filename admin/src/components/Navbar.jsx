import React from "react";
import logo from "../assets/Admin_Assets/nav-logo.svg";
import nav_profile from "../assets/Admin_Assets/nav-profile.svg";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <nav className="max-w-9xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <Link to="/">
            <img src={logo} alt="logo" className="h-10 w-auto object-contain" />
          </Link>
          {/* Increased from h-8 w-8 to h-12 w-12 */}
        </div>
        <div>
          <img src={nav_profile} alt="profile-icon" />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
