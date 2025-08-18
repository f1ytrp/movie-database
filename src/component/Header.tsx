import React, {useState} from "react";
import apiClient from "../api/axios.tsx";
import type {Movie} from "../types.ts";
import {useNavigate} from "react-router-dom";

const SearchIcon = ({ style }: { style?: React.CSSProperties }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        style={style}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
    </svg>
);

interface HeaderProps {
    setSearchResults: (results: Movie[]) => void;
    setSearchQuery: (query: string) => void;
    setIsLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

const Header: React.FC<HeaderProps> = ({setSearchResults, setSearchQuery, setIsLoading, setError,}) => {
    const [input, setInput] = useState("");
    const navigate = useNavigate();

    const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!input.trim()) return;

        setIsLoading(true);
        setError(null);

        try {
            const res = await apiClient.get(`/search/movie?query=${input}`, );
            setSearchResults(res.data.results || []);
            setSearchQuery(input);
            navigate('/')
        } catch (error) {
            console.error("Error fetching search results:", error);
            setError("Failed to fetch movies. Please try again.")
            setSearchResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <header className="header">
            <div className="header-left">
                <div className="logo">
                    <h1 className="logo-text">MOV</h1>
                    <span className="logo-dot"></span>
                </div>
            </div>

            <div className="header-middle">
                <form onSubmit={handleSearch} className="search-wrapper">
                    <span className="search-icon-wrapper">
                      <SearchIcon />
                    </span>
                    <input
                        type="text"
                        placeholder="Search movies..."
                        className="search-input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </form>
            </div>

            <div className="header-right">
                <div className="user-profile">
                    <div className="user-info">
                        <p className="user-greeting">Hello</p>
                        <p className="user-name">Aaditya Nair</p>
                    </div>
                    <img
                        src="https://placehold.co/40x40/34D399/1A202C?text=EM"
                        alt="User Avatar"
                        className="user-avatar"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = "https://placehold.co/40x40/CCCCCC/FFFFFF?text=User";
                        }}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;