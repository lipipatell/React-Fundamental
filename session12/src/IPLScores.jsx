import React, { useEffect, useState } from "react";

function IPLScores() {
  const [scores, setScores] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const getScores = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (res.status !== 200) throw new Error("Failed");
      const data = await res.json();
      setScores(data.slice(0, 5));
    } catch (err) {
      console.error(err);
      setError(true);
      setScores([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getScores();
  }, []);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>IPL Scores</h3>
      {loading ? (
        <p style={styles.info}>Loading scores...</p>
      ) : error ? (
        <p style={styles.error}>Error loading scores</p>
      ) : (
        <ul style={styles.list}>
          {scores.map((p) => (
            <li key={p.id} style={styles.item}>
              {p.name} - Score: {p.id * 10}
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
    backgroundColor: "#ecfdf5",
    color: "#065f46",
    marginBottom: "16px",
  },
  title: { margin: 0, marginBottom: "8px" },
  list: { paddingLeft: "18px", marginTop: 0 },
  item: { marginBottom: "6px" },
  error: { color: "#b91c1c" },
  info: { color: "#6b7280" },
};

export default IPLScores;
