import React from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types';

interface MovieCardProps {
    movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://placehold.co/500x750/1e293b/f1f5f9?text=No+Image';

    return (
        <Link to={`/movie/${movie.id}`} className="movie-card">
            <div className="poster-wrapper">
                <img
                    src={imageUrl}
                    alt={movie.title}
                    loading="lazy"
                    onError={(e) => {
                        (e.target as HTMLImageElement).onerror = null;
                        (e.target as HTMLImageElement).src='https://placehold.co/500x750/1e293b/f1f5f9?text=Error';
                    }}
                />
            </div>
            <div className="card-content">
                <h3 className="card-title">{movie.title}</h3>
                <p className="card-rating">{movie.vote_average.toFixed(1)} ⭐</p>
            </div>
        </Link>
    );
};

export default MovieCard;