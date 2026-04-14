import type { Movie } from "../types/movie";

interface SavedListProps {
  title: string;
  list: Movie[];
  onRemove: (movie: Movie) => void;
  emptyMessage: string;
}

export default function SavedList({
  title,
  list,
  onRemove,
  emptyMessage,
}: SavedListProps) {
  return (
    <section className="mb-10">
      <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight mb-5 pb-3.5 border-b border-border">
        {title}
        {list.length > 0 && (
          <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-[7px] text-xs font-semibold text-accent bg-accent-soft rounded-full">
            {list.length}
          </span>
        )}
      </h2>

      {list.length === 0 ? (
        <p className="py-10 px-6 text-center text-sm text-text-muted bg-bg-card border border-dashed border-border rounded-[14px]">
          {emptyMessage}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((movie) => (
            <li
              key={movie.id}
              className="flex items-center gap-4 max-md:gap-3 px-[18px] max-md:px-3.5 py-3.5 max-md:py-3 bg-bg-card border border-border rounded-[14px] hover:bg-bg-card-hover hover:border-border-hover"
            >
              <span className="text-[28px] max-md:text-[22px] shrink-0 w-12 h-12 max-md:w-10 max-md:h-10 flex items-center justify-center bg-bg-elevated rounded-lg">
                {movie.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold mb-0.5">{movie.title}</p>
                <p className="text-[13px] text-text-secondary">
                  {movie.genre} · {movie.year}
                </p>
              </div>
              <button
                className="shrink-0 px-3.5 py-1.5 text-xs font-medium text-text-secondary bg-[rgba(239,106,106,0.08)] border border-transparent rounded-full hover:text-remove hover:bg-[rgba(239,106,106,0.15)] hover:border-[rgba(239,106,106,0.2)]"
                onClick={() => onRemove(movie)}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
