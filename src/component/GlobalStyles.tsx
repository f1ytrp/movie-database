import React from "react";

const GlobalStyles: React.FC = () => {
    return (
        <style>{`
      /* ========== Reset & Base Styles ========== */
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        background-color: #24323F;
        color: #f1f5f9;      }

      a {
        text-decoration: none;
        color: inherit;
      }

      .app-container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }

      .main-content {
        flex-grow: 1;
        padding: 1rem 0;
        width: 100%;
      }
      
      
      /* Header Layout */
        .header {
          background-color: #1A202C;
          color: white;
          width: 100%;
          display: grid;
          grid-template-columns: auto 1fr auto; /* logo - search - profile */
          align-items: center;
          padding: 0.75rem 1.5rem;
          box-sizing: border-box;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                      0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        /* Left + Right */
        .header-left,
        .header-right {
          display: flex;
          align-items: center;
        }
        
        /* Middle (search) */
        .header-middle {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        /* Search */
        .search-wrapper {
          position: relative;
          flex: 1;
          max-width: 500px;
          min-width: 160px;
        }
        
        .search-icon-wrapper {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0.75rem;
          display: flex;
          align-items: center;
        }
        
        .search-icon {
          height: 1.25rem;
          width: 1.25rem;
          color: #9CA3AF;
        }
        
        .search-input {
          background-color: #2D3748;
          color: #E2E8F0;
          border: none;
          border-radius: 9999px;
          padding: 0.6rem 1rem 0.6rem 2.5rem;
          width: 100%;
          transition: all 0.3s ease;
        }
        
        .search-input:focus {
          outline: none;
          background-color: #374151;
          box-shadow: 0 0 0 2px #34D399;
        }
        
        /* Logo */
        .logo {
          display: flex;
          align-items: center;
        }
        
        .logo-text {
          font-size: 1.875rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          margin: 0;
        }
        
        .logo-dot {
          width: 0.75rem;
          height: 0.75rem;
          background-color: #34D399;
          border-radius: 9999px;
          margin-left: 0.25rem;
        }
        
        /* Responsiveness */
        @media (max-width: 768px) {
          .search-wrapper {
            max-width: 100%;
          }
        }


      @media (max-width: 768px) {
        .search-wrapper {
          display: none;
        }
      }

      .search-icon-wrapper {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        display: flex;
        align-items: center;
        padding-left: 0.75rem;
      }

      .search-icon {
        height: 1.25rem;
        width: 1.25rem;
        color: #A0AEC0;
      }

      .search-input {
        background-color: #2D3748;
        color: #E2E8F0;
        border: 1px solid transparent;
        border-radius: 0.5rem;
        padding: 0.5rem 1rem 0.5rem 2.5rem;
        width: 24rem;
        transition: all 0.2s ease-in-out;
      }

      .search-input:focus {
        outline: none;
        box-shadow: 0 0 0 2px #34D399;
      }

      .notification-btn {
        position: relative;
        padding: 0.5rem;
        background-color: transparent;
        border: none;
        border-radius: 9999px;
        cursor: pointer;
        transition: background-color 0.2s ease-in-out;
      }

      .notification-btn:hover {
        background-color: #2D3748;
      }

      .bell-icon {
        height: 1.5rem;
        width: 1.5rem;
        color: #E2E8F0;
      }

      .notification-dot {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        display: block;
        height: 0.5rem;
        width: 0.5rem;
        border-radius: 9999px;
        background-color: #EC4899;
        border: 2px solid #1A202C;
      }

      .user-profile {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .user-info {
        text-align: right;
      }

      .user-greeting {
        font-size: 0.875rem;
        color: #A0AEC0;
        margin: 0;
      }

      .user-name {
        font-weight: 600;
        margin: 0;
      }

      .user-avatar {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 9999px;
        border: 2px solid #34D399;
        object-fit: cover;
      }

      /* ========== Footer ========== */
      .footer {
        background-color: #1e293b;
        padding: 1.5rem 0;
        text-align: center;
        color: #94a3b8;
        font-size: 0.9rem;
        border-top: 1px solid #334155;
      }

      /* ========== Titles & Status ========== */
      .page-title {
        font-size: 2.2rem;
        margin-bottom: 2rem;
        color: #f1f5f9;
      }

      .status-message {
        text-align: center;
        font-size: 1.2rem;
        padding: 4rem;
        color: #94a3b8;
      }

      .status-message.error {
        color: #f87171;
      }

      /* ========== Movies Grid (CSS Grid) ========== */
      .movie-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr); /* 5 per row on large screens */
        gap: 1.5rem;
      }

      @media (max-width: 1280px) {
        .movie-grid {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      @media (max-width: 1024px) {
        .movie-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      @media (max-width: 768px) {
        .movie-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 480px) {
        .movie-grid {
          grid-template-columns: 1fr;
        }
      }

      .movie-card {
        background-color: #334155;
        border-radius: 8px;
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
        color: #94a3b8;
      },
      .movie-details-container {
          position: relative;
          min-height: 100vh;
          color: #f1f5f9;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          filter: brightness(0.4) blur(6px);
          z-index: -2;
        }
        
        .details-content {
          display: flex;
          gap: 2rem;
          max-width: 1000px;
          padding: 2rem;
          background: rgba(30, 41, 59, 0.8); /* slate glass effect */
          border-radius: 16px;
          backdrop-filter: blur(10px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
        }
        
        .details-poster {
          width: 300px;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
          object-fit: cover;
          flex-shrink: 0;
        }
        
        .details-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .details-info h1 {
          font-size: 2rem;
          font-weight: 700;
          color: #e2e8f0;
        }
        
        .tagline {
          font-style: italic;
          color: #94a3b8;
          font-size: 1rem;
        }
        
        .genres {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .genre-tag {
          background: #475569;
          color: #e2e8f0;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          transition: background 0.3s ease;
        }
        
        .genre-tag:hover {
          background: #64748b;
        }
        
        .details-info h3 {
          margin-top: 1rem;
          font-size: 1.25rem;
          color: #f8fafc;
        }
        
        .details-info p {
          line-height: 1.6;
          color: #cbd5e1;
        }
        
        .extra-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 0.8rem;
          margin-top: 1rem;
        }
        
        .extra-details p {
          font-size: 0.95rem;
          background: #1e293b;
          padding: 0.8rem;
          border-radius: 10px;
          color: #e2e8f0;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

    `}</style>
    );
};

export default GlobalStyles;
