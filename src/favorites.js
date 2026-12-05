
import { useState, useEffect } from "react";

const STORAGE_KEY = "billy-favorite-recipes";
const CHANGE_EVENT = "billy-favorites-changed";

let memoryFavorites = [];

function readFavorites() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(saved)) {
      memoryFavorites = saved;
    }
  } catch {
    // Use temporary memory if storage is unavailable.
  }

  return memoryFavorites;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    function refresh() {
      setFavorites(readFavorites());
    }

    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener("storage", refresh);

    refresh();

    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  function toggleFavorite(id) {
    const current = readFavorites();

    const updated = current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id];

    memoryFavorites = updated;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch {
      // Favorites will remain available for this session.
    }

    setFavorites(updated);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
}
