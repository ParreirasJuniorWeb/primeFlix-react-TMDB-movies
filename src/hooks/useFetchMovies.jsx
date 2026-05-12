// hooks/useFetchMovies.js
import { useState, useEffect, useCallback, useMemo } from 'react';
import { FetchMoviesNowPlaying, fetchMovieGenres } from '../services/api';

export const useFetchMovies = () => {
    const [movies, setMovies] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FETCH FILMES
    const fetchMovies = useCallback(async () => {
        setLoading(true);
        setError(null);
        
        const result = await FetchMoviesNowPlaying();
        
        if (result.success) {
            setMovies(result.data);
            setSelectedCategoryId(null);
        } else {
            setError(result.error);
            setMovies([]);
        }
        
        setLoading(false);
    }, []);

    // FETCH CATEGORIAS
    const fetchCategories = useCallback(async () => {
        const result = await fetchMovieGenres();
        if (result.success) {
            setCategories(result.data);
        } else {
            setCategories([]);
        }
    }, []);

    // CARREGA NO MONTAR
    useEffect(() => {
        fetchMovies();
        fetchCategories();
    }, [fetchMovies, fetchCategories]);

    // LÓGICA DE NEGÓCIO
    const moviesWithGenres = useMemo(() => {
        const categoryMap = categories.reduce((map, cat) => {
            map[cat.id] = cat; return map;
        }, {});
        
        return movies.map(movie => ({
            ...movie,
            genres: (movie.genre_ids || [])
                .map(id => categoryMap[id])
                .filter(Boolean)
        }));
    }, [movies, categories]);

    const filteredMovies = selectedCategoryId 
        ? moviesWithGenres.filter(m => m.genres.some(g => g.id === selectedCategoryId))
        : moviesWithGenres;

    return {
        movies,
        categories,
        filteredMovies,
        selectedCategoryId,
        setSelectedCategoryId,
        loading,
        error,
        refresh: fetchMovies
    };
};

export default useFetchMovies;