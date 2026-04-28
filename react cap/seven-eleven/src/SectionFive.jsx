import React from "react";
import "./SectionFive.css";
import Ten from '../src/ten.png'
import Thirtheen from '../src/thirtheen.png'
const SectionFive = () => {
  return (
    <section className="section-five">

      <div className="banner">
        <img src={Ten} />

        {/* Overlay Content */}
        <div className="overlay">
          <div><img src={Thirtheen} alt="" style={{width:"150px"}}/></div>
          <br />
          <div><button className="shop-btn">Shop Now</button></div>
        </div>
      </div>

    </section>
  );
};

export default SectionFive;