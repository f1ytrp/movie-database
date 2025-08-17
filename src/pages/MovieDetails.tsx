import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '../api/axios.tsx';
import type { MovieDetails as MovieDetailsType } from '../types';

const MovieDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>(); // Get movie ID from URL
    const [movie, setMovie] = useState<MovieDetailsType | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchMovieDetails = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await apiClient.get<MovieDetailsType>(`/movie/${id}`);
                setMovie(response.data);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("An unknown error occurred.");
                }
                console.error(`Failed to fetch details for movie ${id}:`, err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]); // Re-run effect if the ID changes

    if (loading) return <div className="status-message">Loading details...</div>;
    if (error) return <div className="status-message error">Error: {error}</div>;
    if (!movie) return <div className="status-message">Movie not found.</div>;

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://placehold.co/500x750/334155/ffffff?text=No+Image';

    const backdropUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
        : '';

    return (
        <div className="movie-details-container">
            <div className="backdrop" style={{backgroundImage: `url(${backdropUrl})`}}></div>
            <div className="details-content">
                <img className="details-poster" src={posterUrl} alt={movie.title} />
                <div className="details-info">
                    <h1>{movie.title} ({new Date(movie.release_date).getFullYear()})</h1>
                    <p className="tagline">{movie.tagline}</p>
                    <div className="genres">
                        {movie.genres.map(genre => <span key={genre.id} className="genre-tag">{genre.name}</span>)}
                    </div>
                    <h3>Overview</h3>
                    <p>{movie.overview}</p>
                    <div className="extra-details">
                        <p><strong>Rating:</strong> {movie.vote_average.toFixed(1)} / 10</p>
                        <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
                        <p><strong>Status:</strong> {movie.status}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;