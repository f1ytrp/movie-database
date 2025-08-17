import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header-content">
                <Link to="/" className="logo">
                    MyMovieDB
                </Link>
                <nav>
                    {/* You can add more navigation links here */}
                </nav>
            </div>
        </header>
    );
};

export default Header;