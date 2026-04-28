import React from "react";
import "./SectionSix.css";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const SectionSix = () => {
  return (
    <section className="section-six">

      <h2>LET'S SOCIALIZE</h2>

      {/* Icons Row */}
      <div className="social-row">
        
        <div className="social-item">
          <FaInstagram />
          <p>Instagram</p>
        </div>

        <div className="divider" />

        <div className="social-item">
          <FaXTwitter />
          <p>Twitter</p>
        </div>

        <div className="divider" />

        <div className="social-item">
          <FaFacebookF />
          <p>Facebook</p>
        </div>

        <div className="divider" />

        <div className="social-item">
          <FaYoutube />
          <p>Youtube</p>
        </div>

        <div className="divider" />

        <div className="social-item">
          <FaTiktok />
          <p>Tiktok</p>
        </div>

      </div>

      {/* Bottom Text */}
      <p className="hiring-text">
        <strong>We’re Hiring!</strong> Employees can save 15¢/gal.{" "}
        <span><u>Apply Now</u></span>
      </p>

    </section>
  );
};

export default SectionSix;