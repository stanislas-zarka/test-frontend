import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from '../context/FavoritesContext';
import Details from './Details';

// Mock variables
let mockUseApiReturn: any;
let mockNavigate: jest.Mock;

jest.mock('../hooks/useApi', () => ({
  useApi: () => mockUseApiReturn,
}));

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockData = {
  Title: 'Test Movie',
  Year: '2022',
  Poster: 'test.jpg',
  Plot: 'A test plot',
  Genre: 'Drama',
  Director: 'Jane Doe',
  Actors: 'Actor A, Actor B',
  imdbID: 'tt1234567',
  Released: '2022-01-01',
  imdbRating: '8.0',
};

describe('Details', () => {
  beforeEach(() => {
    mockNavigate = jest.fn();
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading spinner', () => {
    mockUseApiReturn = { loading: true, data: null, error: null, request: jest.fn() };
    render(
      <FavoritesProvider>
        <MemoryRouter initialEntries={["/details/tt1234567"]}>
          <Routes>
            <Route path="/details/:imdbID" element={<Details />} />
          </Routes>
        </MemoryRouter>
      </FavoritesProvider>
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders error message', () => {
    mockUseApiReturn = { loading: false, data: null, error: 'Error!', request: jest.fn() };
    render(
      <FavoritesProvider>
        <MemoryRouter initialEntries={["/details/tt1234567"]}>
          <Routes>
            <Route path="/details/:imdbID" element={<Details />} />
          </Routes>
        </MemoryRouter>
      </FavoritesProvider>
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Error!');
  });

  it('renders movie details', () => {
    mockUseApiReturn = { data: mockData, loading: false, error: null, request: jest.fn() };
    render(
      <FavoritesProvider>
        <MemoryRouter initialEntries={["/details/tt1234567"]}>
          <Routes>
            <Route path="/details/:imdbID" element={<Details />} />
          </Routes>
        </MemoryRouter>
      </FavoritesProvider>
    );
    expect(screen.getByText('Test Movie (2022)')).toBeInTheDocument();
    expect(screen.getByAltText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('A test plot')).toBeInTheDocument();
  });

  it('navigates back on back button click', () => {
    mockUseApiReturn = { data: mockData, loading: false, error: null, request: jest.fn() };
    render(
      <FavoritesProvider>
        <MemoryRouter initialEntries={["/details/tt1234567"]}>
          <Routes>
            <Route path="/details/:imdbID" element={<Details />} />
          </Routes>
        </MemoryRouter>
      </FavoritesProvider>
    );
    fireEvent.click(screen.getByLabelText('Go back'));
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});
