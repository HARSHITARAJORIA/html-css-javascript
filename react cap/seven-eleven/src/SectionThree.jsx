import React from "react";
import "./SectionThree.css";

import Five from '../src/five.png'
import Twelve from '../src/twelve.png'
const SectionThree = () => {
  return (
    <section className="section-three">
      
      {/* Left Content */}
      <div className="section-three-left" style={{textAlign:"center"}}>
        <img src={Twelve} alt="" style={{height:"200px",width:"300px"}}/>
        <br />
        <br />

        <button className="learn-btn">Learn More</button>
      </div>

      {/* Right Image */}
      <div className="section-three-right">
        <img src={Five} alt="mountain dew" />
      </div>

    </section>
  );
};

export default SectionThree;