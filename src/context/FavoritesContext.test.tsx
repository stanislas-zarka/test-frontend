import { renderHook, act } from '@testing-library/react';
import { FavoritesProvider, useFavorites } from './FavoritesContext';
import type { Movie } from './FavoritesContext';

const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <FavoritesProvider>{children}</FavoritesProvider>
);

describe('FavoritesContext', () => {
  it('adds, removes, and checks favorites', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    const movie: Movie = { imdbID: '1', Title: 'Test', Year: '2020', Poster: 'poster.jpg' };
    act(() => {
      result.current.addFavorite(movie);
    });
    expect(result.current.favorites).toContainEqual(movie);
    expect(result.current.isFavorite('1')).toBe(true);
    act(() => {
      result.current.removeFavorite('1');
    });
    expect(result.current.favorites).not.toContainEqual(movie);
    expect(result.current.isFavorite('1')).toBe(false);
  });
});
