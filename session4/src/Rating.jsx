import React, { useState } from "react";


function Rating(){

  const [rating, setRating] = useState(0);


  return(
    <div>

      <h2>Zomato Rating</h2>


      {[1,2,3,4,5].map((star)=>(
        
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{
            fontSize:"40px",
            cursor:"pointer",
            color: star <= rating ? "orange" : "gray"
          }}
        >
          ★
        </span>

      ))}


      <h3>
        Rating: {rating}/5
      </h3>


    </div>
  )

}

export default Rating;