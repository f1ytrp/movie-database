import React, {useState} from "react";
import apiClient from "../api/axios.tsx";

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


const Header: React.FC = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<any[]>([]);

    const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!query.trim()) return;

        try {
            const res = await apiClient.get("/search/movie", {
                params: { query },
            });
            setResults(res.data.results || []);
        } catch (error) {
            console.error("Error fetching search results:", error);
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
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </form>
            </div>

            <div className="header-right">
                <div className="user-profile">
                    <div className="user-info">
                        <p className="user-greeting">Hello</p>
                        <p className="user-name">Evan Miller</p>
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