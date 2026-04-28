import React from "react";
import "./SectionFour.css";
import Six from '../src/six.jpeg'
import Seven from '../src/seven.jpeg'
import Eight from '../src/eight.jpeg'
import Nine from '../src/nine.jpeg'
const data = [
  {
    img: Six,
    title: "What Is Espresso?",
    link: "Read More",
  },
  {
    img: Seven,
    title: "Taste The Difference: The Different Types of Coffee Beans and Roasts",
    link: "Read More",
  },
  {
    img: Eight,
    title: "What is A Latte? Enjoy One Today!",
    link: "Read More",
  },
  {
    img: Nine,
    title: "The Pumpkin Somethin",
    link: "Read More",
  },
];

const SectionFour = () => {
  return (
    <section className="section-four">
      
      {/* Header */}
      <div className="section-header">
        <h2>Inside 7-Eleven</h2>
        <br></br>
        <span className="view-all">View All</span>
      </div>

      {/* Cards */}
      <div className="cards-container">
        {data.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt="card" />
            <h3>{item.title}</h3>
            <p className="read-more">{item.link}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default SectionFour;