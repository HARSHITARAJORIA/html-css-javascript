import React from 'react'
import './SectionOne.css'
import Second from '../src/second.png'
const SectionOne = () => {
  return (
    <section className="hero">
      {/* Left Content */}
      <div className="hero-left">
        <h1>A Lil’ Savory, A Lil’ Sweet</h1>
        <p>
          The Waffle Sandwich brings the best of both worlds. Make it yours for $4.
        </p>
        <button className="hero-btn">Find a store</button>
      </div>

      {/* Right Image */}
      <div className="hero-right">
        <img
          src={Second}   // replace with your image
          alt="food"
        />
        
      </div>
    </section>
  );
};

export default SectionOne;
