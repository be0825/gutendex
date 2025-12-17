export default function Menu({ onSelectGenre }) {
  const genres = [
    "Fiction",
    "Mystery",
    "Thriller",
    "Romance",
    "Fantasy",
    "Morality",
    "Society",
    "Power",
    "Justice",
    "Adventure",
    "Tragedy",
    "War",
    "Philosophy",
  ];

  return (
    <nav style={styles.nav}>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelectGenre(genre)}
          style={styles.button}
        >
          {genre}
        </button>
      ))}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    margin: "20px 0",
  },
  button: {
    padding: "8px 14px",
    border: "1px solid #333",
    background: "#f5f5f5",
    cursor: "pointer",
    color: "purple",
  },
};
