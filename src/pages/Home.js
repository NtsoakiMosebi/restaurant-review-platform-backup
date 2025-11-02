import React from 'react';
import { Link } from 'react-router-dom';
import { getAuth } from 'firebase/auth';

export default function Home() {
  const auth = getAuth();
  const user = auth.currentUser;

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section text-center py-5 mb-5 position-relative overflow-hidden">
        <div className="bg-gradient"></div>
        <div className="container position-relative">
          <div className="hero-content">
            <h1 className="display-4 fw-bold text-white mb-4">
              Welcome to FlavorFinder
            </h1>
            <p className="lead text-white mb-4 opacity-90">
              Hello, {user?.email}! Discover hidden gems, share authentic reviews, and connect with food lovers across Lesotho.
            </p>
            <div className="hero-badges">
              <span className="badge bg-light text-dark me-2">🍽️ Authentic Reviews</span>
              <span className="badge bg-light text-dark me-2">📍 Local Favorites</span>
              <span className="badge bg-light text-dark">🌟 Community Driven</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="container">
        <div className="row g-4 mb-5">
          <div className="col-md-3">
            <div className="feature-card card border-0 shadow-lg h-100 text-center">
              <div className="card-body p-4">
                <div className="feature-icon bg-primary text-white rounded-circle mx-auto mb-3">
                  <i className="bi bi-search-heart fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">Discover Restaurants</h5>
                <p className="card-text text-muted">
                  Explore curated dining spots across all 10 districts of Lesotho
                </p>
                <Link to="/browse" className="btn btn-primary mt-auto">
                  Start Exploring
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="feature-card card border-0 shadow-lg h-100 text-center">
              <div className="card-body p-4">
                <div className="feature-icon bg-success text-white rounded-circle mx-auto mb-3">
                  <i className="bi bi-chat-heart fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">Read Reviews</h5>
                <p className="card-text text-muted">
                  Get real insights from fellow food enthusiasts
                </p>
                <Link to="/all-reviews" className="btn btn-success mt-auto">
                  Read Stories
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="feature-card card border-0 shadow-lg h-100 text-center">
              <div className="card-body p-4">
                <div className="feature-icon bg-warning text-white rounded-circle mx-auto mb-3">
                  <i className="bi bi-journal-text fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">My Reviews</h5>
                <p className="card-text text-muted">
                  Manage and track your culinary journey
                </p>
                <Link to="/profile" className="btn btn-warning text-white mt-auto">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div className="feature-card card border-0 shadow-lg h-100 text-center">
              <div className="card-body p-4">
                <div className="feature-icon bg-info text-white rounded-circle mx-auto mb-3">
                  <i className="bi bi-info-circle fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">About Platform</h5>
                <p className="card-text text-muted">
                  Learn about our mission and features
                </p>
                <Link to="/about" className="btn btn-info text-white mt-auto">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Getting Started Guide */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10">
            <div className="guide-card card border-0 shadow-sm">
              <div className="card-body p-5">
                <h3 className="text-center text-primary mb-4">Start Your Culinary Journey</h3>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="guide-step d-flex align-items-start">
                      <div className="step-number bg-primary text-white rounded-circle me-3">1</div>
                      <div>
                        <h6 className="fw-bold">Browse & Discover</h6>
                        <p className="text-muted mb-0">
                          Search restaurants by district, cuisine, or ratings to find your next favorite spot
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="guide-step d-flex align-items-start">
                      <div className="step-number bg-success text-white rounded-circle me-3">2</div>
                      <div>
                        <h6 className="fw-bold">Read Authentic Reviews</h6>
                        <p className="text-muted mb-0">
                          Learn from real experiences shared by our community of food lovers
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="guide-step d-flex align-items-start">
                      <div className="step-number bg-warning text-white rounded-circle me-3">3</div>
                      <div>
                        <h6 className="fw-bold">Share Your Experience</h6>
                        <p className="text-muted mb-0">
                          Write honest reviews and help others discover amazing dining experiences
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="guide-step d-flex align-items-start">
                      <div className="step-number bg-info text-white rounded-circle me-3">4</div>
                      <div>
                        <h6 className="fw-bold">Build Your Food Profile</h6>
                        <p className="text-muted mb-0">
                          Track your reviews and create a personal food journey timeline
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="row text-center">
          <div className="col-12">
            <div className="stats-section bg-light rounded-3 p-5">
              <h4 className="text-primary mb-4">Join Our Growing Community</h4>
              <div className="row justify-content-center">
                <div className="col-md-3">
                  <div className="stat-item">
                    <div className="stat-number text-primary fw-bold display-6">100+</div>
                    <div className="stat-label text-muted">Restaurants</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="stat-item">
                    <div className="stat-number text-success fw-bold display-6">500+</div>
                    <div className="stat-label text-muted">Reviews</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="stat-item">
                    <div className="stat-number text-warning fw-bold display-6">10</div>
                    <div className="stat-label text-muted">Districts</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="stat-item">
                    <div className="stat-number text-info fw-bold display-6">24/7</div>
                    <div className="stat-label text-muted">Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .home-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 1rem;
          margin: 1rem;
        }
        .bg-gradient {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.3);
          border-radius: 1rem;
        }
        .hero-content {
          padding: 3rem 0;
        }
        .hero-badges {
          margin-top: 2rem;
        }
        .feature-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 1rem;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,0.1) !important;
        }
        .feature-icon {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }
        .feature-card:hover .feature-icon {
          transform: scale(1.1);
        }
        .guide-card {
          border-radius: 1rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        .step-number {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-weight: bold;
        }
        .guide-step {
          margin-bottom: 1.5rem;
        }
        .stats-section {
          border: 2px dashed #dee2e6;
        }
        .stat-item {
          padding: 1rem;
        }
        .stat-number {
          line-height: 1;
        }
        @media (max-width: 768px) {
          .hero-content {
            padding: 2rem 0;
          }
          .hero-section {
            margin: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}