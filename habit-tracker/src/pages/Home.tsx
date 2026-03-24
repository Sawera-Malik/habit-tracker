import './index.css';
import analysis from '../assets/analytics.svg';
import sparkels from '../assets/sparkles.svg';
import { Card } from 'antd';
const Home = () => {
  return (
    <main className="home-container">
      <section className="welcome-section">
      <div>
      <h2>Good morning, Alex! 👋</h2>
      <div>
      <p >"The secret of your future is hidden in your daily routine."</p>
      <button className='weekly-report-button' ><img src={analysis} alt="Weekly Report" />Weekly Report</button>
      </div>
      </div>
      <button className="home-button">
        View Today's Habits
      </button>
      </section>
      <section>
        <Card className="today-energy-card">
          <div className="card-header">
            <span className="energy-label"><img src={sparkels} alt="Energy" /> TODAY'S ENERGY</span>
          </div>
          <div className="card-content">
            <div className="card-left">
              <h3>You're 50% through your routine, Alex!</h3>
              <p>Keep the momentum going. Completing your HIIT Workout will push you to 66% and unlock the "Afterburner" badge!</p>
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
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" className="progress-bg" />
                  <circle cx="60" cy="60" r="50" className="progress-fill" style={{ strokeDashoffset: 50 }} />
                </svg>
                <div className="progress-text">
                  <span className="progress-number">3/6</span>
                  <span className="progress-label">HABITS</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
};

export default Home;
