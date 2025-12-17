import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useFavorites from "../hooks/useFavorites";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function fetchBook() {
      const response = await fetch(`https://gutendex.com/books/${id}`);
      const data = await response.json();
      setBook(data);
    }

    fetchBook();
  }, [id]);

  if (!book) {
    return <p>Laster bok...</p>;
  }

  const coverImage = book.formats["image/jpeg"];
  const digitalLink =
    book.formats["text/html"] || book.formats["application/epub+zip"];

  return (
    <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* Boktittel */}
      <h1>{book.title}</h1>

      {/* Coverbilde */}
      {coverImage && (
        <img
          src={coverImage}
          alt={book.title}
          style={{ maxWidth: "300px", marginBottom: "20px" }}
        />
      )}

      {/* Forfatter */}
      <p>
        <strong>Forfatter:</strong> {book.authors.map((a) => a.name).join(", ")}
      </p>

      {/* Antall nedlastninger */}
      <p>
        <strong>Nedlastninger:</strong> {book.download_count}
      </p>

      {/* Kategori */}
      <p>
        <strong>Kategori:</strong> {book.subjects.slice(0, 3).join(", ")}
      </p>

      {/* Språk */}
      <p>
        <strong>Språk:</strong> {book.languages.join(", ")}
      </p>

      {/* Lenke til boka */}
      {digitalLink && (
        <p>
          <a href={digitalLink} target="_blank" rel="noreferrer">
            Les boken digitalt
          </a>
        </p>
      )}

      {/* Favoritt-knapp */}
      <button onClick={() => toggleFavorite(book)}>
        {isFavorite(book.id)
          ? "❤️ Fjern fra favoritter"
          : "🤍 Legg til i favoritter"}
      </button>
    </main>
  );
}
