import React, { useState } from "react";


function PlaylistAdder(){

  const [song,setSong] = useState("");
  const [artist,setArtist] = useState("");

  const [playlist,setPlaylist] = useState([]);



  function addSong(e){

    e.preventDefault();


    setPlaylist([
      ...playlist,
      {
        song:song,
        artist:artist
      }
    ]);


    setSong("");
    setArtist("");

  }



  return(
    <div>

      <h2>Spotify Playlist</h2>


      <form onSubmit={addSong}>


        <input
          type="text"
          placeholder="Song Name"
          value={song}
          onChange={(e)=>setSong(e.target.value)}
        />


        <br/><br/>


        <input
          type="text"
          placeholder="Artist Name"
          value={artist}
          onChange={(e)=>setArtist(e.target.value)}
        />


        <br/><br/>


        <button>
          Add Song
        </button>


      </form>


      <h3>My Playlist</h3>


      <ul>

        {
          playlist.map((item,index)=>(
            <li key={index}>
              {item.song} - {item.artist}
            </li>
          ))
        }

      </ul>


    </div>
  );
}


export default PlaylistAdder;