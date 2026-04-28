// App.jsx

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./ProductActions";


function App() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div
  style={{
    display: "flex",flexWrap: "wrap",gap: "20px",padding: "20px",justifyContent: "center",backgroundColor:"#F4DACD"
  }}
>
  {products.map((product) => (
    <div
      key={product.id}
      style={{
        width: "250px",border: "1px solid #ddd",padding: "15px",textAlign: "center",borderRadius: "10px",boxShadow: "0 2px 8px rgba(0,0,0,0.1)",backgroundColor:"white"
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",height: "200px",objectFit: "contain",marginBottom: "10px",
        }}
      />

      <h3
        style={{
          fontSize: "16px",margin: "10px 0",
        }}
      >
        {product.title}
      </h3>

      <p
        style={{
          fontWeight: "bold",margin: "5px 0",
        }}
      >
        ₹ {product.price}
      </p>

      <p style={{color: "gray",margin: "5px 0",}}
      >
        {product.category}
      </p>
      <button style={{backgroundColor:"darkblue",padding:"5px",color:"white",borderRadius:"8px"}}>Buy Now</button>
    </div>
  ))}
</div>
  );
}

export default App;