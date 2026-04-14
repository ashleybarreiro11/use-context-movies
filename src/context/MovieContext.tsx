import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Movie } from "../types/movie";

interface MoviesContextType {
  favorites: Movie[];
  watchLater: Movie[];
  toggleFavorite: (movie: Movie) => void;
  toggleWatchLater: (movie: Movie) => void;
  isFavorite: (id: number) => boolean;
  isWatchLater: (id: number) => boolean;
}

const MoviesContext = createContext<MoviesContextType | undefined>(undefined);

export function MoviesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const toggleFavorite = (movie: Movie): void => {
    setFavorites((prev) =>
      prev.find((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie],
    );
  };

  const toggleWatchLater = (movie: Movie): void => {
    setWatchLater((prev) =>
      prev.find((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie],
    );
  };

  const isFavorite = (id: number): boolean =>
    favorites.some((m) => m.id === id);

  const isWatchLater = (id: number): boolean =>
    watchLater.some((m) => m.id === id);

  return (
    <MoviesContext.Provider
      value={{
        favorites,
        watchLater,
        toggleFavorite,
        toggleWatchLater,
        isFavorite,
        isWatchLater,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}

export function useMovies(): MoviesContextType {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error("useMovies debe usarse dentro de <MoviesProvider>");
  }
  return context;
}
