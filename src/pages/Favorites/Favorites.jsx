// import CSS file
import "./Favorites.css";

// import custom hook useFetchMovies
import { useFetchFavoriteMovies } from "../../hooks/useFetchFavoriteMovies";

// import MovieCards Componente
import MovieCards from '../../components/MovieCards/MovieCards';

// import LoadingComponent 
import LoadingComponent from "../../components/LoadingComponent/LoadingComponent";

// import NoMoviesComponent
import NoMoviesComponent from "../../components/NoMoviesComponent/NoMoviesComponent";

const Favorites = () => {

    // Extraindo dados do custom hook useFetchMovies
    const {
        favoriteMovies,
        handleDeleteFavorite,
        loading
    } = useFetchFavoriteMovies();

    // 🔍 DEBUG - Coloque AQUI para ver os dados carregados
    console.log('🔥 FAVORITE MOVIES:', favoriteMovies);;

    // ⛔️ GUARDA CONTRA DADOS VAZIOS

    if (loading) {
        return <LoadingComponent />;
    }

    if (!favoriteMovies?.length) {
        return <NoMoviesComponent />;
    }

    return (
        <MovieCards
            movies={favoriteMovies}
            isFavoritedMovieCard={true}
            isMovieCarsCategory={false}
            isSearchedMovieCard={false}
            handleDeleteFavorite={handleDeleteFavorite}
        />
    );
};

export default Favorites;