// import Toastifly Toast Component
import { toast } from 'react-toastify';

export const useSaveMovieInLocalStorage = ( movie ) => {

    // function to save movie to favoriteMoviesArray
    // and local Storage and send message of success or error
    // and show favorite movies in the Favorite page.

    const saveMovie = () => {
        const favoriteMovies = JSON.parse(
            localStorage.getItem("@primefix:favorites")
        ) || [];

        const isAlreadyFavorite = favoriteMovies.some(
            (savedMovie) => savedMovie.id === movie.id
        );
        // Observações - Verificar se o filme já está na lista de favoritos para evitar duplicatas
        // Utilizar o método some() para verificar se o filme já existe na lista de favoritos antes de adicioná-lo, garantindo que não haja duplicatas.
        // O método some() é uma maneira eficiente de verificar 
        // a existência de um item em um array, 
        // retornando true se o filme já estiver presente, 
        // o que ajuda a manter a integridade da lista de favoritos 
        // e evita que o mesmo filme seja adicionado várias vezes.
        if (isAlreadyFavorite) {
            toast.warn("Este filme já está na sua lista de favoritos! ❤️");
            return; // Se existir o filme, não adiciona novamente 
            // e exibe uma mensagem de alerta
        }
        favoriteMovies.push(movie); // adiciona o filme ao array de favoritos
        localStorage.setItem("@primefix:favorites", JSON.stringify(favoriteMovies));
        // Salva a lista atualizada de favoritos no localStorage,
        // convertendo o array para uma string JSON para armazenamento
        // Exibe uma mensagem de sucesso para o usuário
        toast.success("Filme salvo nos favoritos! ❤️");
    };

    return {
        saveMovie,
    }
};

export default useSaveMovieInLocalStorage;