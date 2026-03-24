import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Auth.css';

const Login = () => {
  const location = useLocation();
  const [isResumeMode, setIsResumeMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setIsResumeMode(params.get('mode') === 'resume');
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isResumeMode) {
      console.log('Resume download lead:', { name, email });
      // Trigger download
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Priti_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSubmitted(true);
    } else {
      console.log('Login attempt with:', email, password);
    }
  };

  if (submitted && isResumeMode) {
    return (
      <div className="auth-container">
        <div className="auth-header">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
          <h2>Thank You!</h2>
          <p>Your download should have started automatically.</p>
          <Link to="/" className="auth-button" style={{ marginTop: '2rem', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h2>{isResumeMode ? 'Download Resume' : 'Welcome Back'}</h2>
        <p>
          {isResumeMode 
            ? 'Please provide your basic details to access the full resume.' 
            : 'Enter your details to sign in to your account'}
        </p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isResumeMode && (
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
          />
        </div>

        {!isResumeMode && (
          <>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-wrapper">
                <input type="checkbox" id="remember" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">
                Forgot password?
              </a>
            </div>
          </>
        )}

        <button type="submit" className="auth-button">
          {isResumeMode ? 'Download Now 📄' : 'Sign In'}
        </button>
      </form>

      {!isResumeMode && (
        <>
          <div className="auth-divider">Or continue with</div>
          <div className="social-login">
            <button className="social-button">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
              </svg>
              Google
            </button>
            <button className="social-button">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </button>
          </div>
        </>
      )}

      <div className="auth-footer">
        {isResumeMode ? (
          <Link to="/">Back to website</Link>
        ) : (
          <>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
