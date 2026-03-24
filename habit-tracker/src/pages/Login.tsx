import './index.css';

const Login = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <main>
      <div className="auth-card">
        <h2>Welcome back 👋</h2>
        <p>Please sign in to continue.</p>
        <form onSubmit={handleSubmit}>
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
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;
