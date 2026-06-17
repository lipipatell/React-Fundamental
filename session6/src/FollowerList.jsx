import React from "react";

function FollowerList({ followers }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Followers</h2>
      {followers.length === 0 ? (
        <p style={styles.empty}>No followers yet</p>
      ) : (
        <ul style={styles.list}>
          {followers.map((user, index) => (
            <li key={index} style={styles.item}>
              <span style={styles.badge}>👤</span> {user}
            </li>
          ))}
        </ul>
      )}
      <p style={styles.count}>{followers.length} followers</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#e3f2fd",
    color: "#0d47a1",
    marginBottom: "16px",
  },
  title: { margin: "0 0 12px 0" },
  list: { paddingLeft: "20px", margin: "0 0 12px 0" },
  item: { marginBottom: "8px", fontSize: "14px" },
  badge: { marginRight: "6px" },
  empty: { margin: "0 0 12px 0", fontStyle: "italic", color: "#1565c0" },
  count: { margin: 0, fontSize: "12px", fontStyle: "italic", color: "#1565c0" },
};

export default FollowerList;
