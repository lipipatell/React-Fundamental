import React, { useRef, useState } from "react";

function AddToPlaylist() {
  const [song, setSong] = useState("");

  const [playlist, setPlaylist] = useState([]);

  const inputRef = useRef();

  function addSong() {
    setPlaylist([...playlist, song]);

    setSong("");

    inputRef.current.focus();
  }

  return (
    <div style={styles.container}>
      <h2>Add Song</h2>

      <input
        ref={inputRef}
        type="text"
        value={song}
        onChange={(e) => setSong(e.target.value)}
        placeholder="Enter Song Name"
        style={styles.input}
      />

      <button onClick={addSong} style={styles.button}>
        Add
      </button>

      <h3>Playlist</h3>

      <ul style={styles.list}>
        {playlist.map((item, index) => (
          <li key={index} style={styles.listItem}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    marginRight: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "250px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#ffc107",
    color: "black",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    marginTop: "15px",
    paddingLeft: "20px",
  },
  listItem: {
    marginBottom: "8px",
  },
};

export default AddToPlaylist;
