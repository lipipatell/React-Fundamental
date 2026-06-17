import React, { useEffect, useState } from "react";

function TrendingSongs() {
  const [songs, setSongs] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchSongs = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!res.ok) throw new Error("API Error");
      const data = await res.json();
      setSongs(data.slice(0, 3));
    } catch (err) {
      console.error(err);
      setError(true);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Trending Songs</h3>
      {loading ? (
        <p style={styles.info}>Loading...</p>
      ) : error ? (
        <p style={styles.error}>Error loading data</p>
      ) : (
        <ul style={styles.list}>
          {songs.map((s) => (
            <li key={s.id} style={styles.item}>
              {s.title}
            </li>
          ))}
        </ul>
      )}

      <button onClick={fetchSongs} style={styles.button}>
        Reload
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    marginBottom: "16px",
  },
  title: { margin: 0, marginBottom: "8px" },
  list: { paddingLeft: "18px", marginTop: 0 },
  item: { marginBottom: "6px" },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "6px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  error: { color: "#b91c1c" },
  info: { color: "#6b7280" },
};

export default TrendingSongs;
