// import CSS File
import "./MovieCards.css";

// React-Router para navegação entre páginas
import { Link } from "react-router-dom";
// Opções de formatação para a data de lançamento
import opcoes from "../../utils/formaterDate.js";

// Saber se nesta categoria há movies ou não para serem exibidos:
const isMoviesOfThisCategory = (movie) => {
    let empty;
    const isMovieInCat = movie.every((m) => Object.keys(m).length > 0);
    if (isMovieInCat.length > 0) {
        empty = false;
    } else {
        empty = true;
    }
    return empty;
};

const MovieCards = ({
    movies,
    isMovieCarsCategory = false,
    categories = [],
    handleAllCategory = null,
    handleCategory = null,
    filteredMovies=[],
    handleDeleteFavorite = null,
    isFavoritedMovieCard = false,
    isSearchedMovieCard = false,
}) => {
    {/* Movies Grid */ }
    return !isMovieCarsCategory ? (
        <section className={`movies-grid 
        ${isFavoritedMovieCard ? "favoriteMovies-wrapper" : ""} 
        ${isSearchedMovieCard ? "favoriteMovies-wrapper" : ""}`
        }>
            {isFavoritedMovieCard ? <h1>Meus Filmes Favoritos</h1> :
            isSearchedMovieCard ? <h1>Filmes encontrados</h1> :
                <div className="section-header">
                    <h2 className="section-title">Em Cartaz</h2>
                    <Link to="/movies" className="see-more">Ver tudo →</Link>
                </div>
            }
            
            <div className={`movies-list 
            ${isFavoritedMovieCard ? "favoriteMovies-list" : ""}
            ${isSearchedMovieCard ? "favoriteMovies-list" : ""}
            `}>
                {Array.isArray(movies)
                    ? movies.map((movie) => (
                        <article key={movie.id} className={`movie-card 
                    ${isFavoritedMovieCard ? "favorite-movie-card" : ""}
                    ${isSearchedMovieCard ? "favorite-movie-card" : ""}
                    `}>
                            <div className="movie-poster">
                                <img
                                    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                                    alt={movie.title}
                                    loading="lazy"
                                />
                                <div className="movie-overlay">
                                    <Link to={`/movie/${movie.id}`} className="play-btn">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                            <div className={`movie-info 
                        ${isFavoritedMovieCard ? "favorite-movie-details" : ""}
                        ${isSearchedMovieCard ? "searched-movie" : ""}`}>
                                <h3 className="movie-title">{movie.title}</h3>
                                {
                                    (isFavoritedMovieCard || isSearchedMovieCard)
                                    && (
                                        <>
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
                                        </>
                                    )
                                }
                                <Link to={`/movie/${movie.id}`} className="movie-link">Ver detalhes</Link>
                                {isFavoritedMovieCard && (
                                    <>
                                        <button
                                            className='delete-btn'
                                            onClick={handleDeleteFavorite(movie.id)}
                                        >
                                            Remover dos Favoritos
                                        </button>
                                    </>
                                )
                                }
                            </div>
                        </article>
                    ))
                    :
                    (
                        <article className="movie-card favorite-movie-card">
                            <div className="movie-poster">
                                <img
                                    src={`https://image.tmdb.org/t/p/w500/${movies.poster_path}`}
                                    alt={movies.title}
                                    loading="lazy"
                                />
                                <div className="movie-overlay">
                                    <Link to={`/movie/${movies.id}`} className="play-btn">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                            <div className="movie-info searched-movie">
                                <h2 className="movie-title">{movies.title}</h2>
                                <p>Data de lançamento: <br />
                                    <strong>{new Date(movies.release_date).toLocaleDateString("pt-BR", opcoes)}</strong>
                                </p>
                                <p>Avaliações do filme: <br />
                                    <strong>{movies.vote_average.toFixed(1)} / 10</strong>
                                </p>
                                {movies.genres && (
                                    <p>Gêneros: <br />
                                        <strong>{movies.genres.map(genre => genre.name).join(", ")}</strong>
                                    </p>
                                )}
                                <Link
                                    to={`/movie/${movies.id}`}
                                    className='movie-link'
                                >
                                    Ver Detalhes
                                </Link>
                            </div>
                        </article>
                    )}
            </div>
        </section>
    ) :
        (
            <>
                {/* Movies Categories Grid */}
                <section className="movies-grid">
                    <div className="section-header">
                        <h2 className="section-title">Categorias</h2>
                        <Link to="/movies" className="see-more">Ver tudo →</Link>
                    </div>
                    {/* Movies Categories Grid */}
                    <ul className="categories-container">
                        <li className="category" onClick={() => handleAllCategory()}>Todas</li>
                        {categories
                            && categories.map((cat) => (
                                <li
                                    key={cat.id}
                                    className="category"
                                    onClick={() => handleCategory(cat.id)}
                                >
                                    {cat.name}
                                </li>
                            ))}
                    </ul>
                    <br />
                    <div className="movies-list">
                        {filteredMovies
                            && isMoviesOfThisCategory(filteredMovies)
                            && filteredMovies.map((movie) => (
                                <article key={movie.id} className="movie-card">
                                    <div className="movie-poster">
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                                            alt={movie.title}
                                            loading="lazy"
                                        />
                                        <div className="movie-overlay">
                                            <Link to={`/movie/${movie.id}`} className="play-btn">
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="movie-info">
                                        <h3 className="movie-title">{movie.title}</h3>
                                        <Link to={`/movie/${movie.id}`} className="movie-link">Ver detalhes</Link>
                                    </div>
                                </article>
                            ))}
                        {
                            filteredMovies.length === 0
                            &&
                            <h3 className="movie-title no-movies">Não há filmes cadastrados para a categoria escolhida.</h3>
                        }
                    </div>
                </section>
            </>
        );
};
export default MovieCards;