import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useApi } from '../hooks/useApi';
import Spinner from './Spinner';

interface MovieDetails {
  Title: string;
  Year: string;
  Poster: string;
  Plot: string;
  Genre: string;
  Director: string;
  Actors: string;
  imdbID: string;
  Released?: string;
  imdbRating?: string;
}

const Details: React.FC = () => {
  const { imdbID } = useParams<{ imdbID: string }>();
  const { data, loading, error, request } = useApi<MovieDetails>();
  const navigate = useNavigate();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    if (imdbID) {
      request(`https://www.omdbapi.com/?i=${imdbID}&apikey=YOUR_API_KEY`);
    }
  }, [imdbID, request]);

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-500" role="alert">{error}</div>;
  if (!data) return null;

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded shadow p-4">
      <button className="mb-4 text-blue-600 dark:text-blue-300" onClick={() => navigate(-1)} aria-label="Go back">&larr; Back</button>
      <h1 className="text-2xl font-bold mb-2">{data.Title} ({data.Year})</h1>
      <div className="mb-4">
        <img src={data.Poster} alt={data.Title} className="w-full h-auto rounded" />
      </div>
      <div className="mb-4"><span className="font-semibold">Director:</span> {data.Director}</div>
      <div className="mb-4"><span className="font-semibold">Starring:</span> {data.Actors}</div>
      <div className="mb-4"><span className="font-semibold">Genre:</span> {data.Genre}</div>
      {data.Released && <div className="mb-4"><span className="font-semibold">Release Date:</span> {data.Released}</div>}
      {data.imdbRating && <div className="mb-4"><span className="font-semibold">Rating:</span> {data.imdbRating}</div>}
      <div className="mb-4"><span className="font-semibold">Plot:</span> {data.Plot}</div>
      <div className="flex gap-4">
        <button
          className={`px-4 py-2 rounded ${isFavorite(data.imdbID) ? 'bg-yellow-400' : 'bg-gray-200'}`}
          onClick={() => isFavorite(data.imdbID) ? removeFavorite(data.imdbID) : addFavorite(data)}
          aria-label={isFavorite(data.imdbID) ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite(data.imdbID) ? 'Remove from Favorites ★' : 'Add to Favorites ☆'}
        </button>
      </div>
    </div>
  );
};

export default Details;
