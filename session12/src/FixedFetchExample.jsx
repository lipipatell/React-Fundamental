import React, { useEffect, useState } from "react";

function FixedFetchExample() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      // Intentionally fetch an invalid URL so the component shows the error
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/invalidurl"
      );
      if (!response.ok) throw new Error("HTTP Error");
      const json = await response.json();
      setData(json);
    } catch (err) {
      console.error(err);
      setError(true);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Fixed Fetch Example</h3>

      <div style={styles.controls}>
        <button onClick={fetchData} style={styles.smallButton}>
          Reload
        </button>
      </div>

      {loading ? (
        <p style={styles.info}>Loading...</p>
      ) : error ? (
        <p style={styles.error}>Error loading data</p>
      ) : (
        <pre style={styles.pre}>{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#fff7ed",
    color: "#92400e",
    marginBottom: "16px",
  },
  title: { margin: 0, marginBottom: "8px" },
  pre: { whiteSpace: "pre-wrap", fontSize: "12px" },
  error: { color: "#b91c1c" },
  info: { color: "#6b7280" },
};

export default FixedFetchExample;
