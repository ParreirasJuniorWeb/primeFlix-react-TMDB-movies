// Swiper componente para o carrossel de filmes em destaque
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import "./Home.css";

// // React-Router para navegação entre páginas
import { Link } from "react-router-dom";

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

const Home = () => {

    // Extraindo dados do custom hook useFetchMovies
    const {
        movies,
        categories,
        filteredMovies,
        // selectedCategoryId, // category ID: 28, 1050, ...
        setSelectedCategoryId,
        loading,
        error,
        refresh: fetchMovies
    } = useFetchMovies();

    // 🔍 DEBUG - Coloque AQUI para ver os dados carregados
    console.log('🔥 MOVIES:', movies);
    console.log('📂 CATEGORIES:', categories);
    console.log('🎯 FILTERED:', filteredMovies);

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

    return (
        <div className="home-container">
            {/* Hero Swiper */}
            {/* ✅ HERO - Só renderiza se tiver filmes */}
            <section className="hero-section">
                <Swiper
                    modules={[Navigation, Pagination, EffectFade, Autoplay]}
                    effect="fade"
                    navigation={true}
                    pagination={{ clickable: true }}
                    spaceBetween={0}
                    slidesPerView={1}
                    grabCursor={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    className="hero-swiper"
                >
                    {movies.slice(0, 5).map((movie) => (
                        <SwiperSlide key={movie.id}>
                            <div className="hero-slide">
                                <div
                                    className="hero-background"
                                    style={{
                                        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), 
                                        url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`
                                    }}
                                >
                                    <div className="hero-content">
                                        <h1 className="hero-title">{movie.title}</h1>
                                        <p className="hero-overview">
                                            {movie.overview.length > 150
                                                ? `${movie.overview.substring(0, 150)}...`
                                                : movie.overview
                                            }
                                        </p>
                                        <Link to={`/movie/${movie.id}`} className="hero-btn">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M7 12L12 7M12 7L17 12M12 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            Assistir Agora
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* ✅ FILMES EM CARTAZ */}
            <MovieCards
                movies={movies}
                isFavoritedMovieCard={false}
                isMovieCarsCategory={false}
                isSearchedMovieCard={false}
            />

            {/* ✅ FILMES POR CATEGORIA */}
            <MovieCards
                movie={movies} // Use movies (allMovies)
                categories={categories} // ✅ Use categories
                isMovieCarsCategory={true}
                handleAllCategory={fetchMovies}
                handleCategory={setSelectedCategoryId}
                // ✅ Use filteredMovies if exists selectedCategoryId 
                filteredMovies={filteredMovies}
                isFavoritedMovieCard={false}
                isSearchedMovieCard={false}
            />

        </div>
    );
};

export default Home;