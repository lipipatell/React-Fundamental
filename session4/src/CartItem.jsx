import React, { useState } from "react";

function CartItem(){

  const [quantity, setQuantity] = useState(1);


  return(
    <div>

      <h2>Cart Item</h2>

      <h3>iPhone 15</h3>

      <p>Quantity: {quantity}</p>


      <button onClick={() => setQuantity(quantity + 1)}>
        +
      </button>


      <button 
        onClick={() => {
          if(quantity > 1){
            setQuantity(quantity - 1);
          }
        }}
      >
        -
      </button>


    </div>
  )
}

export default CartItem;