import React, { useEffect, useState } from "react";


function DataFetch(){

  const [data, setData] = useState([]);



  useEffect(()=>{

    fetch("https://jsonplaceholder.typicode.com/posts")

      .then(response => response.json())

      .then(result => {

        setData(result);

      });


  },[]);



  return(
    <div>

      <h2>Posts</h2>


      {
        data.map((item)=>(
          <p key={item.id}>
            {item.title}
          </p>
        ))
      }


    </div>
  );

}


export default DataFetch;