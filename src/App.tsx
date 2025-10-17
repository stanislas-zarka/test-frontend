import { Suspense, lazy } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import SearchBar from './components/SearchBar';
import { useFavorites } from './context/FavoritesContext';
import { useApi } from './hooks/useApi';
import Spinner from './components/Spinner';

const Results = lazy(() => import('./components/Results'));
const Details = lazy(() => import('./components/Details'));

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

function App() {
  const { data, loading, error, request } = useApi<{ Search: Movie[] }>();
  const navigate = useNavigate();
  const { favorites, removeFavorite } = useFavorites();

  const handleSearch = (q: string) => {
    if (q.trim()) {
      request(`https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${encodeURIComponent(q)}`);
    }
  };

  const handleSelect = (id: string) => {
    navigate(`/details/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-300 mb-4">Movie Explorer</h1>
                <SearchBar onSearch={handleSearch} />
                {loading && <Spinner />}
                {error && <div className="text-red-500">{error}</div>}
                <Results movies={data?.Search || []} onSelect={handleSelect} />
                <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-300 mt-8 mb-2">Favorites</h2>
                {favorites.length === 0 ? (
                  <div className="text-gray-500">No favorites yet.</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {favorites.map(movie => (
                      <div key={movie.imdbID} className="bg-white dark:bg-gray-800 rounded shadow p-2 cursor-pointer relative">
                        <img src={movie.Poster} alt={movie.Title} className="w-full h-48 object-cover mb-2 rounded" onClick={() => handleSelect(movie.imdbID)} />
                        <div className="font-bold text-lg">{movie.Title}</div>
                        <div className="text-gray-600">{movie.Year}</div>
                        <button
                          className="absolute top-2 right-2 px-2 py-1 rounded bg-yellow-400"
                          onClick={e => {
                            e.stopPropagation();
                            removeFavorite(movie.imdbID);
                          }}
                        >
                          ★
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            }
          />
          <Route path="/details/:imdbID" element={<Details />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
