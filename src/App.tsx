import { useState } from "react";
import { MoviesProvider, useMovies } from "./context/MovieContext";
import Catalogue from "./pages/Catalogue";
import Saved from "./pages/Saved";

type Page = "catalogue" | "saved";

function NavBar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const { favorites, watchLater } = useMovies();
  const totalSaved = favorites.length + watchLater.length;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg-primary">
      <div className="max-w-6xl mx-auto px-6 flex items-center h-16">
        <span className="text-lg font-bold tracking-tight mr-auto">🎬 CineApp</span>
        <div className="flex gap-1">
          <button
            className={`px-4 py-2 text-sm font-medium rounded-full ${
              page === "catalogue"
                ? "text-text-primary bg-accent-soft"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
            }`}
            onClick={() => setPage("catalogue")}
          >
            Catálogo
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium rounded-full ${
              page === "saved"
                ? "text-text-primary bg-accent-soft"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
            }`}
            onClick={() => setPage("saved")}
          >
            Guardados
            {totalSaved > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 ml-2 text-[11px] font-semibold text-white bg-accent rounded-full">
                {totalSaved}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  const [page, setPage] = useState<Page>("catalogue");

  return (
    <div>
      <NavBar page={page} setPage={setPage} />
      {page === "catalogue" ? <Catalogue /> : <Saved />}
    </div>
  );
}

export default function App() {
  return (
    <MoviesProvider>
      <AppContent />
    </MoviesProvider>
  );
}
