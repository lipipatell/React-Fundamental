import React from "react";
import ProductCard from "./ProductCard";
import UserProfile from "./UserProfile";


function App(){

  return(
    <div>

      <h1>Product Card</h1>

      <ProductCard 
        productName="iPhone 15"
        price={70000}
      />


      <h1>User Profile</h1>

      {/* Passing all props */}
      <UserProfile
        username="Lipi"
        followers={1200}
        profilePic="https://randomuser.me/api/portraits/women/1.jpg"
      />


      {/* Using Default Props */}
      <UserProfile
        username="Guest User"
      />


    </div>
  )
}


export default App;