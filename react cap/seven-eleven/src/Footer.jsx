import React from "react";
import "./Footer.css";
import Eleven from '../src/eleven.svg'
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">

      {/* Top Section */}
      <div className="footer-top">

        {/* Column 1 */}
        <div className="footer-col">
          <h4>Get To Know Us</h4>
          <p>About 7-Eleven</p>
          <p>Blog</p>
          <p>Careers</p>
          <p>Newsroom</p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Franchise Info</h4>
          <p>Our Business Model</p>
          <p>Franchise Process</p>
          <p>Franchising for Veterans</p>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>How Can We Help?</h4>
          <p>Contact Us</p>
          <p>Feedback</p>
          <p>New Vendor Information</p>
          <p>Vendor Guidelines</p>
          <p>Financial Services</p>
          <p>Business Fuel Cards</p>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Download</h4>
          <p>7-Eleven App</p>
          <p>7Now Delivery App</p>
          <p>7Charge App</p>
        </div>

        {/* Logo (IMPORTANT CHANGE) */}
        <div className="footer-logo">
          <img src={Eleven} alt="7-eleven" />
        </div>

      </div>

      {/* Divider */}
      <hr />

      {/* Bottom Links */}
      <div style={{display:"flex",gap:"50px"}}>
        <div className="footer-links">
        <p>
          Terms & Conditions | Privacy Notice | FAQs | California Privacy |
          Your Privacy Choices | California Transparency In Supply Chains Act
        </p>

        <p>
          CA Cleaning Products Right to Know | Do Not Sell or Share My Information |
          Site Accessibility Statement | California Assembly Bill 1305
        </p>
        <span><p style={{fontWeight:"100",fontSize:"10px"}}>©2026 7-ELEVEN, Inc. All rights reserved. 7-ELEVEN, 7NOW, 7Rewards, Brainfreeze, Big Bite, Big Gulp, Slurpee and the Tri-Stripe Design are registered trademarks of 7-ELEVEN.</p></span>
      </div>

      {/* Bottom Row */}
      <div className="footer-bottom" style={{padding:0}}>

        

        <div className="social-icons" >
          <FaFacebookF />
          <FaInstagram />
          <FaXTwitter />
          <FaYoutube />
        </div>

      </div>
      </div>

    </footer>
  );
};

export default Footer;