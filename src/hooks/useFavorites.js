import { useEffect, useState } from "react";

const STORAGE_KEY = "favorites";

function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  function isFavorite(id) {
    return favorites.some((book) => book.id === id);
  }

  function addFavorite(book) {
    if (!isFavorite(book.id)) {
      setFavorites([...favorites, book]);
    }
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((book) => book.id !== id));
  }

  function toggleFavorite(book) {
    isFavorite(book.id) ? removeFavorite(book.id) : addFavorite(book);
  }

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
  };
}

export default useFavorites;
