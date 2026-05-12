// hooks/useFetchSearchMovie.js
import { useState, useEffect, useCallback } from 'react';
import { searchMovies } from "../services/api";

export const useFetchSearchMovies = (query) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FETCH FILMES
    const fetchSearchMovies = useCallback(async () => {
        setLoading(true);
        setError(null);

        const result = await searchMovies(query);

        if (result.success) {
            setMovies(result.data);
        } else {
            setError(result.error);
            setMovies([]);
        }

        setLoading(false);
    }, [query]);

    // CARREGA NO MONTAR
    useEffect(() => {
        fetchSearchMovies();
    }, [fetchSearchMovies]);

    return {
        movies,
        loading,
        error,
        refresh: fetchSearchMovies
    };
};

export default useFetchSearchMovies;