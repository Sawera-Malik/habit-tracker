import './index.css';

const activeHabits = [
  { id: 1, icon: '��', name: 'Morning Meditation', streak: 12, completion: '95%' },
  { id: 2, icon: '📚', name: 'Read 30 Minutes', streak: 8, completion: '88%' },
  { id: 3, icon: '🏋️', name: 'HIIT Workout', streak: 5, completion: '72%' },
  { id: 4, icon: '💧', name: 'Drink 8 Glasses', streak: 15, completion: '97%' },
];

const Profile = () => {
  return (
    <main className="profile-container">
      {/* Hero */}
      <div className="profile-hero">
        <div className="profile-avatar">AR</div>
        <div className="profile-info">
          <h2>Alex Rivera</h2>
          <p className="profile-level">✨ Level 12 Habit Master</p>
          <p className="profile-bio">Building better habits, one day at a time. 🌱</p>
        </div>
      </div>

      {/* Stats */}
      <div className="profile-stats-grid">
        <div className="profile-stat-card">
          <div className="profile-stat-icon">🔥</div>
          <div className="profile-stat-content">
            <div className="profile-stat-value">12</div>
            <div className="profile-stat-label">Current Streak</div>
          </div>
        </div>
        <div className="profile-stat-card">
          <div className="profile-stat-icon">⭐</div>
          <div className="profile-stat-content">
            <div className="profile-stat-value">1,240</div>
            <div className="profile-stat-label">Total Points</div>
          </div>
        </div>
        <div className="profile-stat-card">
          <div className="profile-stat-icon">🏆</div>
          <div className="profile-stat-content">
            <div className="profile-stat-value">4</div>
            <div className="profile-stat-label">Badges Earned</div>
          </div>
        </div>
        <div className="profile-stat-card">
          <div className="profile-stat-icon">✅</div>
          <div className="profile-stat-content">
            <div className="profile-stat-value">243</div>
            <div className="profile-stat-label">Habits Completed</div>
          </div>
        </div>
      </div>

      {/* Active Habits */}
      <h3 className="profile-section-title">Active Habits</h3>
      <div className="habits-list">
        {activeHabits.map(h => (
          <div key={h.id} className="habit-list-item">
            <div className="habit-list-left">
              <div className="habit-list-icon">{h.icon}</div>
              <div>
                <div className="habit-list-name">{h.name}</div>
                <div className="habit-list-streak">🔥 {h.streak} day streak</div>
              </div>
            </div>
            <span className="habit-list-completion">{h.completion}</span>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Profile;
