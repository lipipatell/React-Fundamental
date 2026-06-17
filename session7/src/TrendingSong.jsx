import React, { useEffect } from "react";


function TrendingSongs(){

  useEffect(()=>{

    console.log("Component mounted");

  },[]);


  return(
    <div>
      <h2>Trending Songs</h2>
      <p>Top songs list</p>
    </div>
  );
}


export default TrendingSongs;