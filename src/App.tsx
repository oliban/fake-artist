import { useGame } from './context/GameContext';
import { useLanguageSync } from './hooks/useLanguageSync';
import { Layout } from './components/Layout';
import { HomeScreen } from './components/HomeScreen';
import './App.css';

function App() {
  const { state } = useGame();
  useLanguageSync(); // Sync i18next with GameContext language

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
