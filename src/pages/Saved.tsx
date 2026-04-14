import { useMovies } from "../context/MovieContext";
import SavedList from "../components/SavedList";

export default function Saved() {
  const { favorites, watchLater, toggleFavorite, toggleWatchLater } =
    useMovies();

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-8">
        Mis películas guardadas
      </h1>

      <SavedList
        title="♥ Favoritos"
        list={favorites}
        onRemove={toggleFavorite}
        emptyMessage="No has agregado películas aún."
      />

      <SavedList
        title="⊞ Ver más tarde"
        list={watchLater}
        onRemove={toggleWatchLater}
        emptyMessage="No has agregado películas aún."
      />
    </main>
  );
}
