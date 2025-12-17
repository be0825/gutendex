import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <h1>
        <Link to="/" style={styles.link}>
          Gutenbergs Bibliotek
        </Link>
      </h1>
      <nav>
        <Link to="/favorites" style={styles.link}>
          ❤️ Favoritter
        </Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    textAlign: "center",
    padding: "20px",
    background: "#333",
    color: "white",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
};
