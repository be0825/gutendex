import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Søk etter en bok eller forfatter..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Søk
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    margin: "20px 0",
  },
  input: {
    padding: "8px",
    width: "250px",
  },
  button: {
    padding: "8px 15px",
    cursor: "pointer",
  },
};

export default SearchBar;
