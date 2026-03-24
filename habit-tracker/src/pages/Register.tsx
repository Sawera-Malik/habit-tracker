import './index.css';

const Register = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <main>
      <div className="auth-card">
        <h2>Create account 🌱</h2>
        <p>Start tracking your habits today.</p>
        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <input
              type="text"
              placeholder="Full name"
              className="auth-input"
            />
          </div>
          <div className="auth-field">
            <input
              type="email"
              placeholder="Email address"
              className="auth-input"
            />
          </div>
          <div className="auth-field">
            <input
              type="password"
              placeholder="Password"
              className="auth-input"
            />
          </div>
          <button type="submit" className="auth-submit-btn">
            Create Account
          </button>
        </form>
      </div>
    </main>
  );
};

export default Register;
