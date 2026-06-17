import React, { useState } from "react";


function SongVote(){

  const [vote, setVote] = useState(0);


  return(
    <div>

      <h2>Spotify Song Vote</h2>

      <h3>Shape of You</h3>


      <button onClick={() => setVote(vote + 1)}>
        ⬆️
      </button>


      <span>
        {vote}
      </span>


      <button
        onClick={() => {
          if(vote > 0){
            setVote(vote - 1);
          }
        }}
      >
        ⬇️
      </button>


    </div>
  )

}

export default SongVote;