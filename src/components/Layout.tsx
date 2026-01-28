import React, { ReactNode } from 'react';
import { useGame } from '../context/GameContext';
import { Scoreboard } from './Scoreboard';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { state } = useGame();

  // Show scoreboard when game is active (not during setup phase)
  const showScoreboard = state.phase !== 'setup' && state.players.length > 0;

  return (
    <div className="layout">
      {showScoreboard && (
        <div className="layout-scoreboard">
          <Scoreboard />
        </div>
      )}
      <div className="layout-content">
        {children}
      </div>
    </div>
  );
};
