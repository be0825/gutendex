import useFavorites from "../hooks/useFavorites";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return <p style={{ padding: "20px" }}>Ingen lagrede bøker enda.</p>;
  }

  return (
    <main style={{ padding: "20px" }}>
      <h2>Lagrede bøker</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {favorites.map((book) => (
          <li
            key={book.id}
            style={{
              marginBottom: "15px",
              borderBottom: "1px solid #ccc",
              paddingBottom: "10px",
            }}
          >
            <Link to={`/book/${book.id}`}>
              <strong>{book.title}</strong>
            </Link>

            <br />
            <small>{book.authors.map((a) => a.name).join(", ")}</small>

            <br />
            <button
              onClick={() => removeFavorite(book.id)}
              style={{ marginTop: "5px" }}
            >
              Fjern
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
