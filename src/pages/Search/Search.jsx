import { useEffect } from 'react';

// import react-router-dom to navigate to movie details page.
import { useNavigate, useSearchParams } from "react-router-dom";

// import CSS file
import "../Favorites/Favorites.css";
import "./Search.css";

// import custom hook useFetchMovies
import { useFetchSearchMovies } from "../../hooks/useFetchSearchMovies";

// import MovieCards Componente
import MovieCards from '../../components/MovieCards/MovieCards';

// import LoadingComponent 
import LoadingComponent from "../../components/LoadingComponent/LoadingComponent";

// import ErrorComponent
import ErrorComponent from "../../components/ErrorComponent/ErrorComponent";

// import NoMoviesComponent 
import NoMoviesComponent from "../../components/NoMoviesComponent/NoMoviesComponent";

const Search = () => {
  const [queryString] = useSearchParams();
  const query = queryString.get("query");

  const navigate = useNavigate();

  useEffect(() => {
    if (query === undefined) navigate("/");
  }, [query, navigate]);

  // Extraindo dados do custom hook useFetchMovies
  const {
    movies,
    loading,
    error,
    refresh: fetchSearchMovies
  } = useFetchSearchMovies(query);

  // 🔍 DEBUG - Coloque AQUI para ver os dados carregados
  console.log('🔥 MOVIES:', movies);

  // ⛔️ GUARDA CONTRA DADOS VAZIOS

  if (loading) {
    return <LoadingComponent />;
  }

  if (error) {
    return <ErrorComponent error={error} onRetry={fetchSearchMovies} />;
  }

  if (!movies?.length) {
    return <NoMoviesComponent />;
  }

  return (
    <MovieCards
      movies={movies}
      isFavoritedMovieCard={false}
      isMovieCarsCategory={false}
      isSearchedMovieCard={true}
    />
  );
};

export default Search;

/**
  O hook useSearchParams do react-router-dom 
  (a partir da versão 6) é usado para ler e manipular parâmetros 
  de consulta (query string) na URL, de forma semelhante 
  ao URLSearchParams nativo, mas integrado ao roteamento do React.
 */