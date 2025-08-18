import React, { useState, useEffect } from 'react';
import apiClient from '../api/axios.tsx';
import type { Movie } from '../types.ts';
import MovieCard from '../component/MovieCard';
import {useOutletContext} from "react-router-dom";

interface ContextType {
    searchResults: Movie[];
    searchQuery: string;
    isLoading: boolean;
    error: string | null;
}

interface MovieAPIResponse {
    results: Movie[];
}

const Home: React.FC = () => {
    const { searchResults, searchQuery, isLoading, error } = useOutletContext<ContextType>();

    const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
    const [isPopularLoading, setIsPopularLoading] = useState(false);
    const [popularError, setPopularError] = useState<string | null>(null);
    useEffect(() => {
        const fetchPopularMovies = async () => {
            try {
                setIsPopularLoading(true);
                setPopularError(null);
                const response = await apiClient.get<MovieAPIResponse>('/movie/popular');
                setPopularMovies(response.data.results);
            } catch (err) {
                if (err instanceof Error) {
                    setPopularError(err.message);
                } else {
                    setPopularError("An unknown error occurred.");
                }
                console.error("Failed to fetch popular movies:", err);
            } finally {
                setIsPopularLoading(false);
            }
        };
        if (!searchQuery) {
            fetchPopularMovies();
        }
    }, [searchQuery]);

    const moviesToShow = searchQuery ? searchResults : popularMovies;
    const pageTitle = searchQuery ? `Results for "${searchQuery}"` : "Popular Movies";
    const hasMovies = moviesToShow.length > 0;

    if (isLoading) return <div className="status-message">Searching...</div>;
    if (error) return <div className="status-message error">Search Error: {error}</div>;

    if (isPopularLoading) return <div className="status-message">Loading popular movies...</div>;
    if (popularError) return <div className="status-message error">Error: {popularError}</div>;

    return (
        <div className="container">
            <h1 className="page-title">{pageTitle}</h1>
            {hasMovies ? (
                <div className="movie-grid">
                    {moviesToShow.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                searchQuery && <div className="status-message">No movies found for "{searchQuery}".</div>
            )}
        </div>
    );
};

export default Home;