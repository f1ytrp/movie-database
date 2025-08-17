import React, { useState, useEffect } from 'react';
import apiClient from '../api/axios.tsx';
import type { Movie, MovieAPIResponse } from '../types.ts';
import MovieCard from '../component/MovieCard';

const Home: React.FC = () => {
    const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPopularMovies = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await apiClient.get<MovieAPIResponse>('/movie/popular');
                setPopularMovies(response.data.results);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("An unknown error occurred.");
                }
                console.error("Failed to fetch popular movies:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPopularMovies();
    }, []);

    if (loading) return <div>Loading movies...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container">
            <h1 className="page-title">Popular Movies</h1>
            <div className="movie-grid">
                {popularMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default Home;