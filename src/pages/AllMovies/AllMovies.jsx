import "../../pages/Home/Home.css";
import "./AllMovies.css";

// import custom hook useFetchMovies
import { useFetchMovies } from "../../hooks/useFetchMovies";

// import MovieCards Componente
import MovieCards from '../../components/MovieCards/MovieCards';

// import LoadingComponent 
import LoadingComponent from "../../components/LoadingComponent/LoadingComponent";

// import ErrorComponent
import ErrorComponent from "../../components/ErrorComponent/ErrorComponent";

// import NoMoviesComponent
import NoMoviesComponent from "../../components/NoMoviesComponent/NoMoviesComponent";

const AllMovies = () => {

  // Extraindo dados do custom hook useFetchMovies
  const {
    movies,
    loading,
    error,
    refresh: fetchMovies
  } = useFetchMovies();

  // 🔍 DEBUG - Coloque AQUI para ver os dados carregados
  console.log('🔥 MOVIES:', movies);

  // ⛔️ GUARDA CONTRA DADOS VAZIOS

  if (loading) {
    return <LoadingComponent />;
  }

  if (error) {
    return <ErrorComponent error={error} onRetry={fetchMovies} />;
  }

  if (!movies?.length) {
    return <NoMoviesComponent />;
  }

  {/* Movies Grid */ }
  return (
    <div className="home-container favoriteMovies" id="allMovies">
      <MovieCards
        movies={movies}
        isFavoritedMovieCard={false}
        isMovieCarsCategory={false}
        isSearchedMovieCard={false}
      />
    </div>
  );
};

export default AllMovies;