import React, { useState } from "react";
import axios from "axios";

function AddPlaylist() {
  const [playlist, setPlaylist] = useState({ name: "", description: "" });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    axios
      .post("https://jsonplaceholder.typicode.com/posts", playlist)
      .then((response) => {
        console.log(response.data);
        setMessage("Playlist Added Successfully!");
        setPlaylist({ name: "", description: "" });
        setSubmitting(false);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Failed to add playlist.");
        setSubmitting(false);
      });
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Add Playlist</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={playlist.name}
          onChange={(e) => setPlaylist({ ...playlist, name: e.target.value })}
          style={styles.input}
        />
        <textarea
          placeholder="Description"
          value={playlist.description}
          onChange={(e) =>
            setPlaylist({ ...playlist, description: e.target.value })
          }
          style={{ ...styles.input, height: "80px" }}
        />
        <button type="submit" style={styles.button} disabled={submitting}>
          {submitting ? "Adding..." : "Add Playlist"}
        </button>
      </form>
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    marginBottom: "16px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  title: { margin: 0, marginBottom: "10px" },
  form: { display: "flex", flexDirection: "column", gap: "8px" },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
  },
  button: {
    padding: "10px 14px",
    borderRadius: "6px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  message: { marginTop: "10px" },
};

export default AddPlaylist;
