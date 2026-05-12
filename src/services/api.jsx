// ===================== AXIOS API Config =====================
/* eslint-disable react-refresh/only-export-components */

// services/api.js - ✅ APENAS FUNÇÕES PURO!

// import Axios for HTTP Requests
import axios from "axios";

// Chave de API para acessar os dados do TMDB, 
// armazenada em variáveis de ambiente
const api_key = import.meta.env.VITE_API_KEY; // Sua chave
// import dotenv URL basic:
const URLBase = import.meta.env.VITE_API_URL; // https://api.themoviedb.org/3/

// Base da URL:  https://api.themoviedb.org/3/
// URL da API: /movie/noew_playing?api_key=SUAAPIKEYAQUI=pt=BR

const api = axios.create({
    baseURL: URLBase,
});

// ===================== SERVICES OF MOVIE API =============================

// ===================== MOVIE SERVICES (FUNÇÕES PURO!) =====================

// Fetch All Movies
// 1. Filmes em Cartaz
export const FetchMoviesNowPlaying = async () => {
    try {
        const response = await api.get(
            `movie/now_playing?api_key=${api_key}&language=pt-BR`
        );
        return {
            success: true,
            data: response.data.results || []
        };
    } catch (error) {
        console.error('❌ fetchMoviesNowPlaying:', error);
        return {
            success: false,
            error: error.response?.data || error.message
        };
    }
};

// 2. Categorias/Genres
export const fetchMovieGenres = async () => {
    try {
        const response = await api.get(
            `genre/movie/list?api_key=${api_key}&language=pt-BR`
        );
        return {
            success: true,
            data: response.data.genres || []
        };
    } catch (error) {
        console.error('❌ fetchMovieGenres:', error);
        return {
            success: false,
            error: error.response?.data || error.message
        };
    }
};

// Fetch Movie Details
// 3. Detalhes de um filme
export const FetchMovieDetails = async (movieId) => {
    try {
        const response = await api.get(
            `movie/${movieId}?api_key=${api_key}&language=pt-BR`
        );
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// 4. Busca
export const searchMovies = async (query, page = 1) => {
    try {
        const response = await api.get(
            `search/movie?api_key=${api_key}&language=pt-BR&query=${query}&page=${page}`
        );
        return { success: true, data: response.data.results || [] };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export default api; // Exporta a instância também