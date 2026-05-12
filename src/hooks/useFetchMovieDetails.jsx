import { useCallback, useEffect, useState } from "react";

// import API FetchMovieDetails Service
import { FetchMovieDetails } from "../services/api";

export const useFetchMovieDetails = ( movieId ) => {
    // STATES
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FETCH DETALHES DE UM FILMES
     const fetchDetailsMovie = useCallback(async () => {
        setLoading(true);
        setError(null);
        
        const result = await FetchMovieDetails(movieId);
        
        if (result.success) {
            setMovie(result.data);
        } else {
            setError(result.error);
            setMovie(null);
        }
        
        setLoading(false);
    }, [movieId]);

    // CARREGA NO MONTAR
    useEffect(() => {
        fetchDetailsMovie();
    }, [fetchDetailsMovie]);
  
    return {
        movie,
        loading,
        error,
        refresh: fetchDetailsMovie
    };
};

export default useFetchMovieDetails;