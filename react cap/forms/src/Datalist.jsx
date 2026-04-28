import React, { useState } from "react";


const Datalist = () => {
  const [item, setItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Selected:", item);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        list="products"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        placeholder="Search or select item"
      />

      <datalist id="products">
        <option value="Laptop" />
        <option value="Phone" />
        <option value="Headphones" />
        <option value="Watch" />
        <option value="Backpack" />
      </datalist>

      <br /><br />
      <button type="submit">Submit</button>
    </form>
  );

}

export default Datalist
