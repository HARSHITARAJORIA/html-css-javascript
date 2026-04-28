import React from "react";
import { createRoot } from "react-dom/client";
import Lpu from "./basics/Lpu";
import Harshita from "./basics/Harshita";
import YouthVibe from "./basics/YouthVibe";
import Family from "./basics/Family";
import Classroom from "./basics/Classroom";

createRoot(document.getElementById('root')).render(
    // React.createElement("div",null,React.createElement("p",null,"mind is drainig"),React.createElement("h2",null,"We have to wait for 40 mins"),React.createElement("h1",null,"Students mind is getting blast"))
    // <div>
    //     <p>Mind is draining</p>
    //     <h2>We have to wait for 40 mins</h2>
    //     <h1>Students mind is getting blast</h1>
    // </div>
    // <Harshita />
    // <YouthVibe />
    // <Family />
    <Classroom />

)
