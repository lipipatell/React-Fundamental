import React, { useState } from "react";
import axios from "axios";

function CommentForm() {
  const [data, setData] = useState({ username: "", comment: "" });
  const [response, setResponse] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const submitComment = (e) => {
    e.preventDefault();
    setSubmitting(true);

    axios
      .post("https://jsonplaceholder.typicode.com/comments", data)
      .then((res) => {
        setResponse(res.data);
        setData({ username: "", comment: "" });
        setSubmitting(false);
      })
      .catch((err) => {
        console.error(err);
        setSubmitting(false);
      });
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Add Comment</h3>
      <form onSubmit={submitComment} style={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={data.username}
          onChange={(e) => setData({ ...data, username: e.target.value })}
          style={styles.input}
        />
        <textarea
          placeholder="Comment"
          value={data.comment}
          onChange={(e) => setData({ ...data, comment: e.target.value })}
          style={{ ...styles.input, height: "80px" }}
        />
        <button type="submit" style={styles.button} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {response && (
        <div style={styles.response}>
          <h4>Response:</h4>
          <p>ID : {response.id}</p>
          <p>Username : {response.name || response.username}</p>
          <p>Comment : {response.body || response.comment}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#f0f9ff",
    color: "#0c4a6e",
    marginBottom: "16px",
  },
  title: { margin: 0, marginBottom: "10px" },
  form: { display: "flex", flexDirection: "column", gap: "8px" },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #e6f2ff",
  },
  button: {
    padding: "10px 14px",
    borderRadius: "6px",
    backgroundColor: "#0ea5e9",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  response: { marginTop: "12px", background: "#ffffff", padding: "8px", borderRadius: "6px" },
};

export default CommentForm;
