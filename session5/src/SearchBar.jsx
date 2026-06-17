import React, { useState } from "react";

function SearchBar(){

  const [product, setProduct] = useState("");

  return(
    <div>

      <h2>Flipkart Search</h2>

      <input
        type="text"
        placeholder="Search Product"
        value={product}
        onChange={(e)=>setProduct(e.target.value)}
      />

      <p>
        Searching: {product}
      </p>

    </div>
  );
}

export default SearchBar;