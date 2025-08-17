import React from 'react';

const GlobalStyles: React.FC = () => {
    return (
        <style>{`
      :root {
        --color-bg-primary: #0f172a;  
        --color-bg-secondary: #1e293b; 
        --color-bg-card: #334155;      
        --color-text-primary: #f1f5f9;  
        --color-text-secondary: #94a3b8;
        --color-accent: #38bdf8; 
        --border-radius: 8px;
      }

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        background-color: var(--color-bg-primary);
        color: var(--color-text-primary);
        line-height: 1.6;
      }

      a {
        text-decoration: none;
        color: inherit;
      }

      .container {
        width: 90%;
        max-width: 1200px;
        margin: 0 auto;
      }

      .app-container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }

      .main-content {
        flex-grow: 1;
        padding: 2rem 0;
      }

      .header {
        background-color: var(--color-bg-secondary);
        padding: 1rem 0;
        border-bottom: 1px solid var(--color-bg-card);
        position: sticky;
        top: 0;
        z-index: 10;
      }

      .logo {
        font-size: 1.75rem;
        font-weight: 700;
        color: var(--color-accent);
      }

      .footer {
        background-color: var(--color-bg-secondary);
        padding: 1.5rem 0;
        text-align: center;
        color: var(--color-text-secondary);
        font-size: 0.9rem;
        border-top: 1px solid var(--color-bg-card);
      }

      /* 3. Page Specific Styles */
      .page-title {
        font-size: 2.5rem;
        margin-bottom: 2rem;
        color: var(--color-text-primary);
      }

      .status-message {
        text-align: center;
        font-size: 1.2rem;
        padding: 4rem;
        color: var(--color-text-secondary);
      }

      .status-message.error {
        color: #f87171;
      }

      /* 4. Movie Grid & Card Styling */
      .movie-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1.5rem;
      }

      .movie-card {
        background-color: var(--color-bg-card);
        border-radius: var(--border-radius);
        overflow: hidden;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        display: flex;
        flex-direction: column;
      }

      .movie-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
      }

      .poster-wrapper {
        aspect-ratio: 2 / 3;
      }

      .movie-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .card-content {
        padding: 1rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex-grow: 1;
      }

      .card-title {
        font-size: 1.1rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .card-rating {
        font-size: 0.9rem;
        color: var(--color-text-secondary);
      }
    `}</style>
    );
};

export default GlobalStyles;