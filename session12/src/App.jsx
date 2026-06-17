import React from "react";
import TrendingSongs from "./TrendingSongs.jsx";
import IPLScores from "./IPLScores.jsx";
import FixedFetchExample from "./FixedFetchExample.jsx";

function App() {
  return (
    <div style={styles.app}>
      <h1 style={styles.header}>Session12 - Fetch Examples</h1>
      <TrendingSongs />
      <IPLScores />
      <FixedFetchExample />
    </div>
  );
}

const styles = {
  app: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "28px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#111827",
  },
  header: { marginTop: 0, marginBottom: "18px" },
};

export default App;
