"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((current) => !current)}
      className="mt-4 rounded-md border border-gray-300 px-4 py-2 font-medium transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}