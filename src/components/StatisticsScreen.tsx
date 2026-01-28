import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  getAllPlayerStats,
  calculateFakeArtistSuccessRate,
  calculateAccusationAccuracy,
} from '../utils/statistics';
import './StatisticsScreen.css';

interface StatisticsScreenProps {
  onBack: () => void;
}

export const StatisticsScreen: React.FC<StatisticsScreenProps> = ({ onBack }) => {
  const { t } = useTranslation();
  const allStats = getAllPlayerStats();
  const playerNames = Object.keys(allStats).sort((a, b) => {
    // Sort by games played descending, then by name alphabetically
    const statsA = allStats[a];
    const statsB = allStats[b];
    if (statsB.gamesPlayed !== statsA.gamesPlayed) {
      return statsB.gamesPlayed - statsA.gamesPlayed;
    }
    return a.localeCompare(b);
  });

  const hasStatistics = playerNames.length > 0;

  return (
    <div className="statistics-screen">
      <div className="statistics-header">
        <h1>{t('statistics.title')}</h1>
        <button className="back-button outline" onClick={onBack}>
          {t('common.back')}
        </button>
      </div>

      {!hasStatistics ? (
        <div className="card statistics-empty">
          <p>{t('statistics.noData')}</p>
        </div>
      ) : (
        <div className="statistics-content">
          {playerNames.map((playerName) => {
            const stats = allStats[playerName];
            const fakeSuccessRate = calculateFakeArtistSuccessRate(stats);
            const accusationAccuracy = calculateAccusationAccuracy(stats);

            return (
              <div key={playerName} className="statistics-card card">
                <div className="player-header">
                  <h2 className="player-name">{playerName}</h2>
                  <div className="player-games">
                    {stats.gamesPlayed} {t('statistics.gamesPlayed').toLowerCase()}
                  </div>
                </div>

                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.wins')}</div>
                    <div className="stat-value primary">{stats.wins}</div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.successRate')}</div>
                    <div className="stat-value success">
                      {stats.wins > 0
                        ? `${Math.round((stats.wins / stats.gamesPlayed) * 100)}%`
                        : '0%'}
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.fakeArtist')}</div>
                    <div className="stat-value accent">{stats.timesAsFakeArtist}</div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.fakeSuccessRate')}</div>
                    <div className="stat-value info">
                      {stats.timesAsFakeArtist > 0 ? `${fakeSuccessRate}%` : 'N/A'}
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.accusations')}</div>
                    <div className="stat-value secondary">
                      {stats.correctAccusations}/{stats.totalVotes}
                    </div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-label">{t('statistics.accuracy')}</div>
                    <div className="stat-value purple">
                      {stats.totalVotes > 0 ? `${accusationAccuracy}%` : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
