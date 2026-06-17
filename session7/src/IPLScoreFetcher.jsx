import React, { useEffect, useState } from "react";


function IPLScoreFetcher(){

  const [headline,setHeadline] = useState("");


  useEffect(()=>{

    fetch("https://jsonplaceholder.typicode.com/posts")

    .then(response => response.json())

    .then(data => {

      setHeadline(data[0].title);

    });


  },[]);



  return(
    <div>

      <h2>IPL Match Score</h2>

      <h3>
        Match Headline:
      </h3>

      <p>
        {headline}
      </p>


    </div>
  );
}


export default IPLScoreFetcher;