import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import Menu from "./components/Menu";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  async function fetchBooks(url) {
    const response = await fetch(url);
    const data = await response.json();
    setBooks(data.results);
    setNextPage(data.next);
    setPrevPage(data.previous);
  }

  useEffect(() => {
    if (!searchTerm) return;
    fetchBooks(`https://gutendex.com/books?search=${searchTerm}`);
  }, [searchTerm]);

  return (
    <main style={{ padding: "20px" }}>
      <SearchBar onSearch={setSearchTerm} />
      <Menu onSelectGenre={setSearchTerm} />

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/book/${book.id}`}>{book.title}</Link>
          </li>
        ))}
      </ul>

      <div>
        {prevPage && <button onClick={() => fetchBooks(prevPage)}>Prev</button>}
        {nextPage && <button onClick={() => fetchBooks(nextPage)}>Next</button>}
      </div>
    </main>
  );
}
