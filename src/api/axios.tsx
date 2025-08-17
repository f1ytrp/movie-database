import axios from 'axios';

const TMDB_KEY = import.meta.env.VITE_APP_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const apiClient = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: TMDB_KEY,
    },
});

export default apiClient;