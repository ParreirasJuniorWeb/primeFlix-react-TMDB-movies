import { useEffect, useState } from 'react';

// import Toastifly Toast Component
import { toast } from 'react-toastify';

export const useFetchFavoriteMovies = () => {

    // useState to hold the list of favorite movies
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    // useEffect to fetch favorite movies
    // from local storage or an API
    useEffect(() => {

        let isMounted = true; // Flag para verificar se componente ainda existe

        const fetchFavoriteMovies = () => {
            if (isMounted) {
                setLoading(false);

                // Example: Fetching from local storage
                const favorites = JSON.parse(
                    localStorage.getItem('@primefix:favorites')
                ) || [];

                setFavoriteMovies(favorites);
                setLoading(false);
            }
        };

        fetchFavoriteMovies();

        return () => {
            // Reset of favorite movies when the component unmounts
            // to avoid memory leaks
            // Limpeza do estado ao desmontar o componente
            // Reset dos filmes, erro e loading para evitar 
            // vazamento de memória
            isMounted = false;
        }
    }, []);

    // function handleDeleteFavorite to remove a movie from favorites
    const handleDeleteFavorite = (movieId) => () => {
        const updatedFavorites = favoriteMovies.filter(
            (movie) => movie.id !== movieId
        );
        setFavoriteMovies(updatedFavorites);
        localStorage.setItem('@primefix:favorites', JSON.stringify(updatedFavorites));
        toast.success("Filme removido dos favoritos! 😢");
    };

    return {
        favoriteMovies,
        handleDeleteFavorite,
        loading
    }
};

export default useFetchFavoriteMovies;