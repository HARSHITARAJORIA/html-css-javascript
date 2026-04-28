

import React from "react";
import "./Navbar.css";
import { FaMapMarkerAlt, FaUserCircle } from "react-icons/fa";
import First from '../src/first.svg'

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* LEFT SECTION */}
      <div className="nav-left">
        <img
          src={First} // replace with your logo path
          alt="logo"
          className="logo"
        />

        <div className="nav-links">
          <a href="#">Food</a>
          <a href="#">Drinks</a>
          <a href="#">7REWARDS®</a>
          <a href="#">Order 7NOW® Delivery</a>
          <a href="#">Shop 7Collection®</a>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="nav-right">
        <div className="store">
          <FaMapMarkerAlt />
          <span>Find a Store</span>
        </div>

        <i class="fa-regular fa-circle-user" style={{color:"#00ff99"}}></i>
      </div>
    </nav>
  );
};

export default Navbar;