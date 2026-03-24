import './index.css';
import analysis from '../assets/analytics.svg';
import sparkles from '../assets/sparkles.svg';
import { Card } from 'antd';

interface Habit {
  id: number;
  name: string;
  icon: string;
  color: string;
  streak: number;
  time: string;
  done: boolean;
}

const todayHabits: Habit[] = [
  { id: 1, name: 'Morning Meditation', icon: '🧘', color: '#E8F5E9', streak: 12, time: '7:00 AM', done: true },
  { id: 2, name: 'Read 30 Minutes', icon: '📚', color: '#E3F2FD', streak: 8, time: '8:00 AM', done: true },
  { id: 3, name: 'HIIT Workout', icon: '🏋️', color: '#FFF3E0', streak: 5, time: '9:00 AM', done: false },
  { id: 4, name: 'Drink 8 Glasses of Water', icon: '💧', color: '#E0F7FA', streak: 15, time: 'All day', done: false },
  { id: 5, name: 'Evening Walk', icon: '🚶', color: '#F3E5F5', streak: 3, time: '6:00 PM', done: false },
  { id: 6, name: 'Journal Writing', icon: '📝', color: '#FBE9E7', streak: 7, time: '9:00 PM', done: false },
];

const Home = () => {
  const completed = todayHabits.filter(h => h.done).length;
  const total = todayHabits.length;
  const pct = Math.round((completed / total) * 100);
  const circumference = 2 * Math.PI * 45;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <main className="home-container">
      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-text">
          <h2>Good morning, Alex! 👋</h2>
          <p>"The secret of your future is hidden in your daily routine."</p>
          <div className="welcome-actions">
            <button className="weekly-report-button">
              <img src={analysis} alt="Analytics" />
              Weekly Report
            </button>
          </div>
        </div>
        <button className="home-button">
          View Today's Habits
        </button>
      </section>

      {/* Today's Energy Card */}
      <Card className="today-energy-card">
        <div className="card-header">
          <span className="energy-label">
            <img src={sparkles} alt="Energy" />
            TODAY'S ENERGY
          </span>
        </div>
        <div className="card-content">
          <div className="card-left">
            <h3>You're {pct}% through your routine, Alex!</h3>
            <p>
              Keep the momentum going. Completing your HIIT Workout will push you to 66%
              and unlock the "Afterburner" badge!
            </p>
            <div className="card-stats">
              <div className="stat">
                <span className="stat-icon">🔥</span>
                <span className="stat-text">12 Day Streak</span>
              </div>
              <div className="stat">
                <span className="stat-icon">⭐</span>
                <span className="stat-text">1,240 Points</span>
              </div>
            </div>
          </div>
          <div className="card-right">
            <div className="circular-progress">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" className="progress-bg" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="progress-fill"
                  style={{ strokeDasharray: circumference, strokeDashoffset: dashOffset }}
                />
              </svg>
              <div className="progress-text">
                <span className="progress-number">{completed}/{total}</span>
                <span className="progress-label">HABITS</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Today's Habits Section */}
      <section className="habits-section">
        <div className="section-header">
          <h3 className="section-title">Today's Habits</h3>
          <button className="view-all-link">View all</button>
        </div>
        <div className="habits-grid">
          {todayHabits.map(habit => (
            <div key={habit.id} className={`habit-item-card${habit.done ? ' completed' : ''}`}>
              <div className="habit-icon" style={{ background: habit.color }}>
                {habit.icon}
              </div>
              <div className="habit-info">
                <p className="habit-name">{habit.name}</p>
                <div className="habit-meta">
                  <span>🔥 {habit.streak} day streak</span>
                  <span>· {habit.time}</span>
                </div>
              </div>
              <button className={`habit-check-btn${habit.done ? ' checked' : ''}`}>
                {habit.done ? '✓' : ''}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
