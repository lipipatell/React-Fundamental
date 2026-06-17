import React, { useRef, useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");

  const [message, setMessage] = useState("");

  const messageRef = useRef();

  return (
    <div style={styles.container}>
      <h2>Feedback Form</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your Name"
        style={styles.input}
      />

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your Message"
        ref={messageRef}
        style={styles.textarea}
      />

      <button
        onClick={() => messageRef.current.focus()}
        style={styles.button}
      >
        Focus Message
      </button>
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
    display: "block",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "100%",
    maxWidth: "300px",
  },
  textarea: {
    display: "block",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "100%",
    maxWidth: "300px",
    minHeight: "100px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default FeedbackForm;
