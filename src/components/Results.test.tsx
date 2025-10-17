import { render, screen, fireEvent } from '@testing-library/react';
import Results from './Results';
import { FavoritesProvider } from '../context/FavoritesContext';

const movies = [
  { imdbID: '1', Title: 'Movie One', Year: '2020', Poster: 'poster1.jpg' },
  { imdbID: '2', Title: 'Movie Two', Year: '2021', Poster: 'poster2.jpg' },
];

describe('Results', () => {
  it('renders movie cards', () => {
    render(
      <FavoritesProvider>
        <Results movies={movies} onSelect={() => {}} />
      </FavoritesProvider>
    );
    expect(screen.getByText('Movie One')).toBeInTheDocument();
    expect(screen.getByText('Movie Two')).toBeInTheDocument();
  });

  it('shows no results found when empty', () => {
    render(
      <FavoritesProvider>
        <Results movies={[]} onSelect={() => {}} />
      </FavoritesProvider>
    );
    expect(screen.getByText(/no results found/i)).toBeInTheDocument();
  });

  it('toggles favorite on star button click', () => {
    render(
      <FavoritesProvider>
        <Results movies={movies} onSelect={() => {}} />
      </FavoritesProvider>
    );
    const starButtons = screen.getAllByRole('button');
    fireEvent.click(starButtons[0]);
    expect(starButtons[0]).toHaveTextContent('\u2605');
    fireEvent.click(starButtons[0]);
    expect(starButtons[0]).toHaveTextContent('\u2606');
  });
});
