import './index.css';

interface Activity {
  id: number;
  name: string;
  initials: string;
  action: string;
  habit: string;
  badge?: string;
  time: string;
  emoji: string;
}

const activities: Activity[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    initials: 'SC',
    action: 'completed',
    habit: 'Morning Meditation',
    badge: '7-Day Streak 🔥',
    time: '5 min ago',
    emoji: '🧘',
  },
  {
    id: 2,
    name: 'Marcus Lee',
    initials: 'ML',
    action: 'completed',
    habit: 'Evening Run',
    badge: 'Marathon Prep 🏅',
    time: '22 min ago',
    emoji: '🏃',
  },
  {
    id: 3,
    name: 'Priya Patel',
    initials: 'PP',
    action: 'unlocked',
    habit: '"Bookworm" badge',
    time: '1 hr ago',
    emoji: '📚',
  },
  {
    id: 4,
    name: 'James Wright',
    initials: 'JW',
    action: 'hit a',
    habit: '30-day streak',
    badge: 'Legend Status 🌟',
    time: '2 hrs ago',
    emoji: '🔥',
  },
  {
    id: 5,
    name: 'Lena Kim',
    initials: 'LK',
    action: 'completed',
    habit: 'Drink 8 Glasses of Water',
    time: '3 hrs ago',
    emoji: '💧',
  },
  {
    id: 6,
    name: 'David Torres',
    initials: 'DT',
    action: 'completed',
    habit: 'HIIT Workout',
    badge: 'Iron Will 💪',
    time: '4 hrs ago',
    emoji: '🏋️',
  },
];

const avatarColors = ['#7DE8A1', '#74b9ff', '#fd79a8', '#fdcb6e', '#a29bfe', '#00cec9'];

const Feed = () => {
  return (
    <main className="feed-container">
      <div className="feed-header">
        <h2>Friends Feed</h2>
        <p>See what your friends are up to.</p>
      </div>

      <div className="activity-feed">
        {activities.map((activity, idx) => (
          <div key={activity.id} className="activity-card">
            <div
              className="activity-avatar"
              style={{ background: `linear-gradient(135deg, ${avatarColors[idx % avatarColors.length]}, ${avatarColors[(idx + 2) % avatarColors.length]})` }}
            >
              {activity.initials}
            </div>
            <div className="activity-content">
              <p className="activity-name">{activity.name}</p>
              <p className="activity-text">
                {activity.emoji}{' '}
                <strong>{activity.action}</strong> <em>{activity.habit}</em>
              </p>
              {activity.badge && (
                <span className="activity-badge">🏆 {activity.badge}</span>
              )}
            </div>
            <span className="activity-time">{activity.time}</span>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Feed;
