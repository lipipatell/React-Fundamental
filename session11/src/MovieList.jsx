import React, { useEffect, useState } from "react";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    // Mock data for demonstration (TMDB requires real API key)
    const mockMovies = [
      { id: 1, title: "Avatar" },
      { id: 2, title: "Avengers: Endgame" },
      { id: 3, title: "Titanic" },
      { id: 4, title: "Joker" },
      { id: 5, title: "The Dark Knight" },
    ];

    setTimeout(() => {
      setMovies(mockMovies);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Trending Movies</h3>
      <ul style={styles.list}>
        {movies.map((movie) => (
          <li key={movie.id} style={styles.item}>
            {movie.title}
          </li>
        ))}
      </ul>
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
  title: { margin: 0, marginBottom: "10px" },
  list: { paddingLeft: "18px", margin: 0 },
  item: { marginBottom: "6px" },
  loading: { padding: "16px" },
  error: { padding: "16px", color: "#b91c1c" },
};

export default MovieList;
