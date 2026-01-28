import { useState } from 'react';
import { useGame } from './context/GameContext';
import { useLanguageSync } from './hooks/useLanguageSync';
import { Layout } from './components/Layout';
import { HomeScreen } from './components/HomeScreen';
import { PlayerSetup } from './components/PlayerSetup';
import { StatisticsScreen } from './components/StatisticsScreen';
import { GameSettings } from './components/GameSettings';
import { RoleReveal } from './components/RoleReveal';
import { DrawingPhase } from './components/DrawingPhase';
import { VoteEntry } from './components/VoteEntry';
import { GuessPhase } from './components/GuessPhase';
import { RoundResults } from './components/RoundResults';
import { GameEnd } from './components/GameEnd';
import './App.css';

function App() {
  const { state } = useGame();
  useLanguageSync();
  const [showStatistics, setShowStatistics] = useState(false);

  if (showStatistics) {
    return (
      <Layout>
        <StatisticsScreen onBack={() => setShowStatistics(false)} />
      </Layout>
    );
  }

  if (state.phase === 'playerSetup') {
    return (
      <Layout>
        <PlayerSetup />
      </Layout>
    );
  }

  if (state.phase === 'gameSettings') {
    return (
      <Layout>
        <GameSettings />
      </Layout>
    );
  }

  if (state.phase === 'roleReveal') {
    return (
      <Layout>
        <RoleReveal />
      </Layout>
    );
  }

  if (state.phase === 'drawing') {
    return (
      <Layout>
        <DrawingPhase />
      </Layout>
    );
  }

  if (state.phase === 'voting') {
    return (
      <Layout>
        <VoteEntry />
      </Layout>
    );
  }

  if (state.phase === 'guess') {
    return (
      <Layout>
        <GuessPhase />
      </Layout>
    );
  }

  if (state.phase === 'roundResults') {
    return (
      <Layout>
        <RoundResults />
      </Layout>
    );
  }

  if (state.phase === 'gameEnd') {
    return (
      <Layout>
        <GameEnd />
      </Layout>
    );
  }

  return (
    <Layout>
      {state.phase === 'setup' ? (
        <HomeScreen />
      ) : (
        <div className="App">
          <h1>Game in progress...</h1>
          <p>Phase: {state.phase}</p>
          <p>This is a placeholder. Other game screens will be implemented in future tasks.</p>
        </div>
      )}
    </Layout>
  );
}

export default App;
