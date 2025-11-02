import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';

export default function Navbar() {
  const auth = getAuth();
  const user = auth.currentUser;
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/auth');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const isActiveRoute = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="custom-navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <Link to="/" className="nav-brand" onClick={closeMobileMenu}>
          <div className="brand-icon">
            <i className="bi bi-emoji-heart-eyes"></i>
          </div>
          <span className="brand-text">FlavorFinder</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="toggle-bar"></span>
          <span className="toggle-bar"></span>
          <span className="toggle-bar"></span>
        </button>

        {/* Navigation Menu */}
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li className="nav-item">
              <Link 
                to="/" 
                className={isActiveRoute('/')}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-house me-2"></i>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/browse" 
                className={isActiveRoute('/browse')}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-search me-2"></i>
                Discover
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/all-reviews" 
                className={isActiveRoute('/all-reviews')}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-chat-text me-2"></i>
                Reviews
                <span className="badge bg-primary ms-2 hidden-mobile">Community</span>
              </Link>
            </li>
            <li className="nav-item hidden-mobile">
              <Link 
                to="/profile" 
                className={isActiveRoute('/profile')}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-person me-2"></i>
                My Profile
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/about" 
                className={isActiveRoute('/about')}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-info-circle me-2"></i>
                About
              </Link>
            </li>
          </ul>

          {/* User Section */}
          <div className="nav-user-section">
            {user ? (
              <div className="user-menu flex-center">
                <div className="user-info hidden-mobile">
                  <div className="user-welcome">Welcome back!</div>
                  <div className="user-email">{user.email}</div>
                </div>
                <div className="user-actions flex-center">
                  <Link 
                    to="/profile" 
                    className="btn-profile hidden-desktop"
                    onClick={closeMobileMenu}
                  >
                    <i className="bi bi-person"></i>
                  </Link>
                  <button 
                    className="btn-logout"
                    onClick={handleLogout}
                    title="Sign out"
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    <span className="hidden-mobile">Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-actions">
                <Link 
                  to="/auth" 
                  className="btn-login"
                  onClick={closeMobileMenu}
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Profile Quick Action */}
        {user && (
          <div className="mobile-profile hidden-desktop">
            <Link to="/profile" className="profile-button">
              <i className="bi bi-person"></i>
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .custom-navbar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 2px 20px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          text-decoration: none;
          color: white;
          font-weight: 700;
          font-size: 1.5rem;
          transition: transform 0.3s ease;
        }

        .nav-brand:hover {
          transform: translateY(-2px);
          color: white;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 0.75rem;
          font-size: 1.25rem;
          transition: all 0.3s ease;
        }

        .nav-brand:hover .brand-icon {
          background: rgba(255,255,255,0.3);
          transform: scale(1.1);
        }

        .brand-text {
          background: linear-gradient(135deg, #fff, #e3f2fd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-toggle {
          display: none;
          flex-direction: column;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          width: 30px;
          height: 30px;
          justify-content: space-between;
        }

        .toggle-bar {
          width: 100%;
          height: 3px;
          background: white;
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .nav-toggle.active .toggle-bar:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .nav-toggle.active .toggle-bar:nth-child(2) {
          opacity: 0;
        }

        .nav-toggle.active .toggle-bar:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        .nav-menu {
          display: flex;
          align-items: center;
          flex-grow: 1;
          justify-content: space-between;
          margin-left: 2rem;
        }

        .nav-links {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          align-items: center;
        }

        .nav-item {
          margin: 0 0.5rem;
        }

        .nav-link {
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          transition: all 0.3s ease;
          font-weight: 500;
          display: flex;
          align-items: center;
          white-space: nowrap;
        }

        .nav-link:hover,
        .nav-link.active {
          color: white;
          background: rgba(255,255,255,0.1);
          transform: translateY(-1px);
        }

        .nav-link.active {
          background: rgba(255,255,255,0.2);
          font-weight: 600;
        }

        .nav-user-section {
          display: flex;
          align-items: center;
        }

        .user-menu {
          gap: 1rem;
        }

        .user-info {
          text-align: right;
          color: white;
        }

        .user-welcome {
          font-size: 0.875rem;
          opacity: 0.8;
        }

        .user-email {
          font-size: 0.75rem;
          opacity: 0.6;
          font-weight: 500;
        }

        .user-actions {
          gap: 0.5rem;
        }

        .btn-profile,
        .btn-logout {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          text-decoration: none;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          cursor: pointer;
        }

        .btn-profile:hover,
        .btn-logout:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .btn-login {
          background: rgba(255,255,255,0.9);
          color: #667eea;
          padding: 0.5rem 1.5rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
        }

        .btn-login:hover {
          background: white;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          color: #764ba2;
        }

        .mobile-profile {
          margin-left: 1rem;
        }

        .profile-button {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .profile-button:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.1);
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .nav-container {
            padding: 0 1rem;
            height: 60px;
          }

          .nav-toggle {
            display: flex;
          }

          .nav-menu {
            position: fixed;
            top: 60px;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            flex-direction: column;
            padding: 1rem;
            margin: 0;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            border-top: 1px solid rgba(255,255,255,0.1);
          }

          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .nav-links {
            flex-direction: column;
            width: 100%;
            margin-bottom: 1rem;
          }

          .nav-item {
            margin: 0.25rem 0;
            width: 100%;
          }

          .nav-link {
            padding: 1rem;
            justify-content: flex-start;
            border-radius: 0.5rem;
            width: 100%;
          }

          .nav-user-section {
            width: 100%;
            justify-content: center;
          }

          .user-menu {
            flex-direction: column;
            width: 100%;
            gap: 1rem;
          }

          .user-info {
            text-align: center;
          }

          .user-actions {
            width: 100%;
            justify-content: center;
          }

          .btn-logout {
            width: 100%;
            justify-content: center;
          }

          .auth-actions {
            width: 100%;
          }

          .btn-login {
            width: 100%;
            justify-content: center;
          }

          .brand-text {
            font-size: 1.25rem;
          }
        }

        /* Small mobile devices */
        @media (max-width: 480px) {
          .nav-container {
            padding: 0 0.75rem;
          }

          .brand-text {
            font-size: 1.1rem;
          }

          .brand-icon {
            width: 35px;
            height: 35px;
            margin-right: 0.5rem;
          }
        }

        /* Animation for navbar items */
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nav-menu.active .nav-item {
          animation: slideIn 0.3s ease forwards;
        }

        .nav-menu.active .nav-item:nth-child(1) { animation-delay: 0.1s; }
        .nav-menu.active .nav-item:nth-child(2) { animation-delay: 0.15s; }
        .nav-menu.active .nav-item:nth-child(3) { animation-delay: 0.2s; }
        .nav-menu.active .nav-item:nth-child(4) { animation-delay: 0.25s; }
        .nav-menu.active .nav-item:nth-child(5) { animation-delay: 0.3s; }
      `}</style>
    </nav>
  );
}