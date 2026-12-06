// src/favorites.ts (new file, directly inside src, extension .ts)
export type Favorite = {
  id: number;
  type: "movie" | "tv";
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
};

const KEY = "favorites";

export const getFavorites = (): Favorite[] =>
  JSON.parse(localStorage.getItem(KEY) || "[]");

export const isFavorite = (type: string, id: number) =>
  getFavorites().some((fav) => fav.type === type && fav.id === id);

export const toggleFavorite = (favorite: Favorite) => {
  const favorites = getFavorites();

  const updated = isFavorite(favorite.type, favorite.id)
    ? favorites.filter(
        (fav) => !(fav.type === favorite.type && fav.id === favorite.id),
      )
    : [...favorites, favorite];

  localStorage.setItem(KEY, JSON.stringify(updated));
};
