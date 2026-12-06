import PosterCard from "../components/PosterCard";
import { getFavorites } from "../favorites";

function FavoritesPage() {
  const favorites = getFavorites();

  return (
    <div className="container">
      <h2>Favorites</h2>

      {favorites.length === 0 && (
        <p>No favorites yet. Open a movie or series and add it here.</p>
      )}

      <div className="row">
        {favorites.map((fav) => (
          <PosterCard
            key={`${fav.type}-${fav.id}`}
            type={fav.type}
            item={fav}
          />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;
