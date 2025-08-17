import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <p>&copy; {new Date().getFullYear()} MyMovieDB. All rights reserved.</p>
            <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </footer>
    );
};

export default Footer;