// import CSS file
import "./Movie.css";

import { opcoes } from "../../utils/formaterDate.js";

// react hooks imports
// useState para gerenciar o estado do filme, loading e erro
// useEffect para buscar os dados do filme quando o componente é montado
import { useEffect } from "react";

// import custom hook useFetchMoviesDetails
import { useFetchMovieDetails } from "../../hooks/useFetchMovieDetails.jsx";

// import custom hook useSaveMovieInLocalStorage
import { useSaveMovieInLocalStorage }  from "../../hooks/useSaveMovieInLocalStorage.jsx";

// import LoadingComponent 
import LoadingComponent from "../../components/LoadingComponent/LoadingComponent";

// import ErrorComponent
import ErrorComponent from "../../components/ErrorComponent/ErrorComponent";

// import NoMoviesComponent
import NoMoviesComponent from "../../components/NoMoviesComponent/NoMoviesComponent";

// import react-router-dom
import { useNavigate, useParams } from "react-router-dom";

const Movie = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    useEffect(() => {
        if (id === undefined) navigate("/");
    }, [id, navigate]);

    // Extraindo dados do custom hook useFetchMovies
    const {
        movie,
        loading,
        error,
        fetchDetailsMovie
    } = useFetchMovieDetails(id);

    const { saveMovie } = useSaveMovieInLocalStorage(movie);

    // 🔍 DEBUG - Coloque AQUI para ver os dados carregados
    console.log('🔥 MOVIE:', movie);

    // ⛔️ GUARDA CONTRA DADOS VAZIOS

    if (loading) {
        return <LoadingComponent />;
    }

    if (error) {
        return <ErrorComponent error={error} onRetry={fetchDetailsMovie} />;
    }

    if (!movie) {
        return <NoMoviesComponent />;
    }

    return (
        <div className="movie-info-container">
            <div className="movie-header">
                <h1 className="section-title">{movie.title}</h1>
                <div className="btn-container">
                    <button
                        className="see-more"
                        onClick={saveMovie}
                    >
                        Salvar →
                    </button>
                    <a
                        href={`https://www.youtube.com/results?search_query=${movie.title}+Trailer`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="see-more"
                    >
                        Ver o trailer →
                    </a>
                </div>
            </div>
            <div className="movie-info movie">
                <h2>{movie.title}</h2>
                <p>Status:
                    <span>
                        <strong>
                            {
                                movie.status === "Released"
                                    ? "Lançado"
                                    : movie.status
                            }
                        </strong>
                    </span>
                </p>
                <p>Tagline:
                    <span>
                        <strong>
                            {movie.tagline || "Sem tagline disponível"}
                        </strong>
                    </span>
                </p>
                <h3>Sinopse</h3>
                <p>{movie.overview}</p>
            </div>
            <div className="movie-details">
                <h3>Movie Details</h3>
                <p>Data de lançamento: <br />
                    <strong>{new Date(movie.release_date).toLocaleDateString("pt-BR", opcoes)}</strong>
                </p>
                <p>Avaliações do filme: <br />
                    <strong>{movie.vote_average.toFixed(1)} / 10</strong>
                </p>
                {movie.genres && (
                    <p>Gêneros: <br />
                        <strong>{movie.genres.map(genre => genre.name).join(", ")}</strong>
                    </p>
                )}
                <p>Página inicial: <br />
                    <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
                        <strong>{movie.homepage}</strong>
                    </a>
                </p>
                <p>Popularidade: <br />
                    <strong>{movie.popularity.toFixed(1)}</strong>
                </p>
                <p>Receita: <br />
                    <strong>${movie.revenue.toLocaleString("pt-BR")}</strong>
                </p>
                <p>Orçamento R$: <br />
                    <strong>${movie.budget.toLocaleString("pt-BR")}</strong>
                </p>
                <p>Companhias de produção: <br />
                    <strong>{movie.production_companies.map(company => company.name).join(", ")}</strong>
                </p>
            </div>
            {/* Add more movie details as needed */}
            <div className="movie-poster">
                <h3 className="section-title trailer">Trailer</h3>
                {
                    movie.backdrop_path !== null
                        ?
                        <img
                            src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`}
                            alt={movie.title}
                            loading="lazy"
                        />
                        :
                        <p>Sem vídeo do trailer do filme.</p>
                }
                {
                    movie.backdrop_path !== null
                    &&
                    <div className="movie-overlay">
                        <a
                            href={`https://www.youtube.com/results?search_query=${movie.title}+Trailer`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="play-btn"
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </a>
                    </div>
                }
            </div>
        </div>
    );
};

export default Movie;
