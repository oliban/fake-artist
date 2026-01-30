import React, { ReactNode } from 'react';
import { useGame } from '../context/GameContext';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { state, setPhase } = useGame();

  const isHomeScreen = state.phase === 'setup';

  const handleHomeClick = () => {
    setPhase('setup');
  };

  return (
    <div className="layout">
      {!isHomeScreen && (
        <button
          className="home-button-nav"
          onClick={handleHomeClick}
          aria-label="Go to home"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </button>
      )}
      <div className="layout-content">
        {children}
      </div>
    </div>
  );
};
