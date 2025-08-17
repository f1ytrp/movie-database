// src/App.tsx

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';
import './App.css';
import GlobalStyles from "./component/GlobalStyles.tsx";

const App: React.FC = () => {
    return (
        <>
            <GlobalStyles/>
            <div className="app-container">
                <Header />
                <main className="main-content">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </>
    );
};

export default App;