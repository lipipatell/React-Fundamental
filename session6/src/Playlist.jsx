import React from "react";

function Playlist({ songs }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Playlist</h2>
      {songs.length === 0 ? (
        <p style={styles.empty}>No songs in playlist</p>
      ) : (
        <ul style={styles.list}>
          {songs.map((song, index) => (
            <li key={index} style={styles.item}>
              <span style={styles.songTitle}>{song.title}</span>
              <span style={styles.songArtist}> - {song.artist}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#f3e5f5",
    color: "#4a148c",
    marginBottom: "16px",
  },
  title: { margin: "0 0 12px 0" },
  list: { paddingLeft: "20px", margin: 0 },
  item: { marginBottom: "8px", fontSize: "14px" },
  songTitle: { fontWeight: "600" },
  songArtist: { fontStyle: "italic", color: "#6a1b9a" },
  empty: { margin: 0, fontStyle: "italic" },
};

export default Playlist;
