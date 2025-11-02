import React, { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function AuthPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-background">
          <div className="background-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        
        <div className="auth-card-container">
          <div className="auth-card">
            {/* Header */}
            <div className="auth-header text-center mb-4">
              <div className="auth-icon">
                <i className="bi bi-emoji-heart-eyes"></i>
              </div>
              <h2 className="auth-title">
                {isRegistering ? 'Join FlavorFinder' : 'Welcome Back'}
              </h2>
              <p className="auth-subtitle">
                {isRegistering 
                  ? 'Create your account and start exploring amazing restaurants' 
                  : 'Sign in to continue your culinary journey'
                }
              </p>
            </div>

            {/* Error Display */}
            {error && (
              <div className="alert alert-danger auth-alert">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {error}
              </div>
            )}
            
            {/* Auth Form */}
            <form onSubmit={isRegistering ? handleRegister : handleLogin}>
              <div className="form-group">
                <label className="form-label">
                  <i className="bi bi-envelope me-2"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control auth-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={loading}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">
                  <i className="bi bi-lock me-2"></i>
                  Password
                </label>
                <input
                  type="password"
                  className="form-control auth-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  minLength={6}
                  disabled={loading}
                />
                <div className="form-text">
                  Minimum 6 characters required
                </div>
              </div>
              
              {/* Submit Button */}
              <button 
                className="btn auth-btn w-100 mb-4" 
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    {isRegistering ? 'Creating Account...' : 'Signing In...'}
                  </>
                ) : (
                  isRegistering ? (
                    <>
                      <i className="bi bi-person-plus me-2"></i>
                      Create Account
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In
                    </>
                  )
                )}
              </button>
            </form>

            {/* Toggle Auth Mode */}
            <div className="auth-toggle text-center">
              {isRegistering ? (
                <p className="text-muted">
                  Already have an account?{' '}
                  <button 
                    className="auth-toggle-btn" 
                    onClick={() => setIsRegistering(false)}
                    disabled={loading}
                  >
                    Sign in here
                  </button>
                </p>
              ) : (
                <p className="text-muted">
                  No account yet?{' '}
                  <button 
                    className="auth-toggle-btn" 
                    onClick={() => setIsRegistering(true)}
                    disabled={loading}
                  >
                    Create one here
                  </button>
                </p>
              )}
            </div>

            {/* Features List */}
            <div className="auth-features mt-4">
              <div className="row text-center">
                <div className="col-4">
                  <div className="feature-item">
                    <i className="bi bi-search text-primary"></i>
                    <small>Discover</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="feature-item">
                    <i className="bi bi-chat-text text-success"></i>
                    <small>Review</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="feature-item">
                    <i className="bi bi-share text-warning"></i>
                    <small>Share</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .auth-container {
          position: relative;
          width: 100%;
          max-width: 400px;
        }
        .auth-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }
        .background-shapes {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
        }
        .shape-1 {
          width: 100px;
          height: 100px;
          top: -20px;
          left: -20px;
        }
        .shape-2 {
          width: 150px;
          height: 150px;
          bottom: -50px;
          right: -50px;
        }
        .shape-3 {
          width: 60px;
          height: 60px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .auth-card-container {
          position: relative;
          z-index: 2;
        }
        .auth-card {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(20px);
          border-radius: 1.5rem;
          padding: 2.5rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border: 1px solid rgba(255,255,255,0.2);
        }
        .auth-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 2rem;
        }
        .auth-title {
          color: #2c3e50;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }
        .auth-subtitle {
          color: #6c757d;
          margin-bottom: 2rem;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-label {
          font-weight: 600;
          color: #495057;
          margin-bottom: 0.5rem;
        }
        .auth-input {
          border: 2px solid #e9ecef;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        .auth-input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }
        .auth-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 0.75rem;
          padding: 0.75rem;
          font-weight: 600;
          color: white;
          transition: all 0.3s ease;
        }
        .auth-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        .auth-btn:disabled {
          opacity: 0.7;
        }
        .auth-toggle-btn {
          background: none;
          border: none;
          color: #667eea;
          font-weight: 600;
          text-decoration: underline;
          cursor: pointer;
        }
        .auth-toggle-btn:hover:not(:disabled) {
          color: #764ba2;
        }
        .auth-toggle-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .auth-alert {
          border-radius: 0.75rem;
          border: none;
          background: rgba(220, 53, 69, 0.1);
          color: #dc3545;
        }
        .feature-item {
          padding: 0.5rem;
        }
        .feature-item i {
          font-size: 1.25rem;
          display: block;
          margin-bottom: 0.25rem;
        }
        .feature-item small {
          font-weight: 600;
          color: #6c757d;
        }
        @media (max-width: 480px) {
          .auth-card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}