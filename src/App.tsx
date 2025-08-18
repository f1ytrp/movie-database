// src/App.tsx

import React, {useState} from 'react';
import { Outlet } from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';
import './App.css';
import GlobalStyles from "./component/GlobalStyles.tsx";
import type {Movie} from "./types.ts";

const App: React.FC = () => {
    // ✨ CHANGE: Use the Movie type and add loading/error states
    const [searchResults, setSearchResults] = useState<Movie[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    return (
        <>
            <GlobalStyles />
            <div className="app-container">
                <Header
                    setSearchResults={setSearchResults}
                    setSearchQuery={setSearchQuery}
                    setIsLoading={setIsLoading}
                    setError={setError}
                />
                <main className="main-content">
                    <Outlet context={{ searchResults, searchQuery, isLoading, error }} />
                </main>
                <Footer />
            </div>
        </>
    );
};

export default App;