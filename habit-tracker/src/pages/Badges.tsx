import './index.css';

interface Badge {
  id: number;
  icon: string;
  title: string;
  desc: string;
  earned: boolean;
}

const badges: Badge[] = [
  { id: 1, icon: '🔥', title: 'First Flame', desc: 'Complete your first habit', earned: true },
  { id: 2, icon: '⚡', title: 'Afterburner', desc: 'Complete 66% of habits in a day', earned: true },
  { id: 3, icon: '📚', title: 'Bookworm', desc: 'Read for 7 days straight', earned: true },
  { id: 4, icon: '🏃', title: 'Road Runner', desc: 'Run 5 times in a week', earned: true },
  { id: 5, icon: '💧', title: 'Hydrated', desc: 'Drink water daily for 14 days', earned: false },
  { id: 6, icon: '🧘', title: 'Inner Peace', desc: '30-day meditation streak', earned: false },
  { id: 7, icon: '🌟', title: 'Legend', desc: 'Maintain a 30-day streak', earned: false },
  { id: 8, icon: '🏋️', title: 'Iron Will', desc: 'Complete 50 workouts', earned: false },
];

const Badges = () => {
  const earned = badges.filter(b => b.earned).length;

  return (
    <main className="badges-container">
      <div className="badges-header">
        <h2>Badges & Achievements</h2>
        <p>Track your milestones and unlock new rewards.</p>
      </div>

      {/* Stats row */}
      <div className="badges-stats-row">
        <div className="stat-card">
          <div className="stat-card-icon">🏆</div>
          <div className="stat-card-value">{earned}</div>
          <div className="stat-card-label">Badges Earned</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">🔥</div>
          <div className="stat-card-value">12</div>
          <div className="stat-card-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">⭐</div>
          <div className="stat-card-value">1,240</div>
          <div className="stat-card-label">Total Points</div>
        </div>
      </div>

      {/* Badge grid */}
      <div className="badges-grid">
        {badges.map(badge => (
          <div key={badge.id} className={`badge-card${badge.earned ? '' : ' locked'}`}>
            <div className="badge-icon">{badge.icon}</div>
            <p className="badge-title">{badge.title}</p>
            <p className="badge-desc">{badge.desc}</p>
            {badge.earned
              ? <span className="badge-earned-tag">✓ Earned</span>
              : <span className="badge-earned-tag" style={{ color: '#9F9489', background: '#f0f0f0' }}>🔒 Locked</span>
            }
          </div>
        ))}
      </div>
    </main>
  );
};

export default Badges;
