import React from "react";
import "./SectionTwo.css";
import Four from '../src/four.png'
import Three from '../src/three.png'
const SectionTwo = () => {
  return (
    <section className="section-two">
      
      {/* Card 1 */}
      <div className="card">
        <img src={Three} alt="delivery" className="card-img" />

        <p className="card-text">
          Get $7 OFF your first 7NOW® Delivery order** with code: 711TREAT
        </p>

        <button className="card-btn">Sign Up Now</button>
      </div>

      {/* Card 2 */}
      <div className="card">
        <img src={Four} alt="rewards" className="card-img" />

        <p className="card-text">
          Get the 7-Eleven app and reap the rewards.
        </p>

        <button className="card-btn">Get the App</button>
      </div>

    </section>
  );
};

export default SectionTwo;