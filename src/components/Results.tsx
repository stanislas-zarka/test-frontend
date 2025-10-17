import React from 'react';
import { useFavorites } from '../context/FavoritesContext';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

const Results: React.FC<{ movies: Movie[]; onSelect: (id: string) => void }> = ({ movies, onSelect }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (!movies.length) return <div className="text-gray-500">No results found.</div>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {movies.map((movie: Movie) => (
        <div key={movie.imdbID} className="bg-white rounded shadow p-2 cursor-pointer relative">
          <img src={movie.Poster} alt={movie.Title} className="w-full h-48 object-cover mb-2 rounded" onClick={() => onSelect(movie.imdbID)} />
          <div className="font-bold text-lg">{movie.Title}</div>
          <div className="text-gray-600">{movie.Year}</div>
          <button
            className={`absolute top-2 right-2 px-2 py-1 rounded ${isFavorite(movie.imdbID) ? 'bg-yellow-400' : 'bg-gray-200'}`}
            onClick={e => {
              e.stopPropagation();
              isFavorite(movie.imdbID) ? removeFavorite(movie.imdbID) : addFavorite(movie);
            }}
          >
            {isFavorite(movie.imdbID) ? '\u2605' : '\u2606'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Results;
