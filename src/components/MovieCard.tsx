import type { Movie } from "../types/movie";
import { useMovies } from "../context/MovieContext";

const genreColorMap: Record<string, string> = {
  "bg-blue":   "text-[#7cb9ef] bg-[rgba(124,185,239,0.12)]",
  "bg-pink":   "text-[#d196e0] bg-[rgba(209,150,224,0.12)]",
  "bg-red":    "text-[#ef7c7c] bg-[rgba(239,124,124,0.12)]",
  "bg-amber":  "text-[#efbf6a] bg-[rgba(239,191,106,0.12)]",
  "bg-green":  "text-[#6aefaa] bg-[rgba(106,239,170,0.12)]",
  "bg-purple": "text-[#b07cef] bg-[rgba(176,124,239,0.12)]",
};

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { toggleFavorite, toggleWatchLater, isFavorite, isWatchLater } =
    useMovies();

  const fav = isFavorite(movie.id);
  const later = isWatchLater(movie.id);

  return (
    <div className="bg-bg-card border border-border rounded-2xl overflow-hidden hover:bg-bg-card-hover hover:border-border-hover">
      <div className="flex items-center justify-center h-36 text-5xl bg-bg-elevated border-b border-border">
        {movie.emoji}
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold tracking-tight mb-1.5">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 text-sm text-text-secondary mb-4">
          <span
            className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full ${genreColorMap[movie.genreColor] ?? ""}`}
          >
            {movie.genre}
          </span>
          <span>{movie.year}</span>
        </div>
        <div className="flex gap-2">
          <button
            className={`flex-1 py-2 text-xs font-medium rounded-lg border ${
              fav
                ? "text-fav bg-fav-soft border-[rgba(239,106,142,0.2)]"
                : "text-text-secondary bg-bg-elevated border-border hover:text-text-primary hover:border-border-hover"
            }`}
            onClick={() => toggleFavorite(movie)}
          >
            {fav ? "♥ Favorito" : "♡ Favorito"}
          </button>
          <button
            className={`flex-1 py-2 text-xs font-medium rounded-lg border ${
              later
                ? "text-later bg-later-soft border-[rgba(106,173,239,0.2)]"
                : "text-text-secondary bg-bg-elevated border-border hover:text-text-primary hover:border-border-hover"
            }`}
            onClick={() => toggleWatchLater(movie)}
          >
            {later ? "✓ Guardado" : "+ Ver después"}
          </button>
        </div>
      </div>
    </div>
  );
}
