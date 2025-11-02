import React from 'react';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="hero-section text-center text-white py-5 position-relative overflow-hidden">
        <div className="hero-background"></div>
        <div className="container position-relative">
          <div className="hero-content py-5">
            <h1 className="display-4 fw-bold mb-4">About FlavorFinder</h1>
            <p className="lead mb-4">
              Your Trusted Guide to Authentic Dining Experiences in Lesotho
            </p>
            <div className="hero-badges">
              <span className="badge bg-light text-dark me-2">🍽️ Food Discovery</span>
              <span className="badge bg-light text-dark me-2">👥 Community Powered</span>
              <span className="badge bg-light text-dark">🌟 Verified Reviews</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Mission Section */}
        <div className="row mb-5">
          <div className="col-lg-10 mx-auto">
            <div className="mission-card card border-0 shadow-lg">
              <div className="card-body p-5 text-center">
                <div className="mission-icon mb-4">
                  <i className="bi bi-bullseye"></i>
                </div>
                <h2 className="text-primary mb-4">Our Mission</h2>
                <p className="lead text-muted mb-4">
                  To create the most trusted and comprehensive platform for discovering and sharing 
                  authentic dining experiences across all 10 districts of Lesotho. We believe every 
                  meal tells a story, and every review helps someone discover their next favorite spot.
                </p>
                <div className="row mt-4">
                  <div className="col-md-4">
                    <div className="value-item">
                      <i className="bi bi-heart text-danger fs-1 mb-3"></i>
                      <h5>Authentic</h5>
                      <p className="text-muted">Real reviews from real people</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="value-item">
                      <i className="bi bi-shield-check text-success fs-1 mb-3"></i>
                      <h5>Trusted</h5>
                      <p className="text-muted">Verified and reliable information</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="value-item">
                      <i className="bi bi-people text-primary fs-1 mb-3"></i>
                      <h5>Community</h5>
                      <p className="text-muted">Powered by food lovers like you</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center text-primary mb-5">Why Choose FlavorFinder?</h2>
            <div className="row g-4">
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-map feature-icon"></i>
                    </div>
                    <h5 className="card-title">Comprehensive Coverage</h5>
                    <p className="card-text text-muted">
                      Explore restaurants across all 10 districts of Lesotho, from bustling city centers 
                      to hidden gems in rural areas.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-chat-heart feature-icon"></i>
                    </div>
                    <h5 className="card-title">Authentic Insights</h5>
                    <p className="card-text text-muted">
                      Read genuine reviews from real customers who've actually dined at these establishments. 
                      No fake reviews, no sponsored content.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-star feature-icon"></i>
                    </div>
                    <h5 className="card-title">Smart Recommendations</h5>
                    <p className="card-text text-muted">
                      Our platform learns from your preferences to suggest restaurants you'll love, 
                      making every dining decision easier and more enjoyable.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-phone feature-icon"></i>
                    </div>
                    <h5 className="card-title">Mobile-First Design</h5>
                    <p className="card-text text-muted">
                      Access FlavorFinder anywhere, anytime. Our responsive design ensures a seamless 
                      experience on all your devices.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-lightning feature-icon"></i>
                    </div>
                    <h5 className="card-title">Real-Time Updates</h5>
                    <p className="card-text text-muted">
                      Get instant notifications about new reviews, restaurant updates, and community 
                      activities as they happen.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="feature-card card border-0 h-100">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon-wrapper mb-4">
                      <i className="bi bi-graph-up feature-icon"></i>
                    </div>
                    <h5 className="card-title">Local Impact</h5>
                    <p className="card-text text-muted">
                      Support local businesses and help them grow. Your reviews directly impact 
                      restaurant visibility and success in your community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="tech-card card border-0 shadow-sm">
              <div className="card-body p-5">
                <h3 className="text-center text-primary mb-5">Built With Modern Technology</h3>
                <div className="row">
                  <div className="col-md-6">
                    <div className="tech-stack mb-4">
                      <h5 className="text-success mb-3">
                        <i className="bi bi-laptop me-2"></i>
                        Frontend Excellence
                      </h5>
                      <div className="tech-items">
                        <span className="tech-item">React.js</span>
                        <span className="tech-item">Modern CSS3</span>
                        <span className="tech-item">Bootstrap 5</span>
                        <span className="tech-item">Responsive Design</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tech-stack mb-4">
                      <h5 className="text-warning mb-3">
                        <i className="bi bi-server me-2"></i>
                        Backend Power
                      </h5>
                      <div className="tech-items">
                        <span className="tech-item">Node.js</span>
                        <span className="tech-item">Express.js</span>
                        <span className="tech-item">Firebase Auth</span>
                        <span className="tech-item">Firestore DB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center text-primary mb-5">How FlavorFinder Works</h2>
            <div className="row g-4">
              <div className="col-md-3">
                <div className="step-card text-center">
                  <div className="step-number">01</div>
                  <h5>Discover</h5>
                  <p className="text-muted">
                    Browse through hundreds of restaurants across Lesotho using smart filters and search
                  </p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="step-card text-center">
                  <div className="step-number">02</div>
                  <h5>Experience</h5>
                  <p className="text-muted">
                    Visit restaurants and enjoy authentic Basotho cuisine and international flavors
                  </p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="step-card text-center">
                  <div className="step-number">03</div>
                  <h5>Share</h5>
                  <p className="text-muted">
                    Write honest reviews about your experience to help fellow food enthusiasts
                  </p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="step-card text-center">
                  <div className="step-number">04</div>
                  <h5>Connect</h5>
                  <p className="text-muted">
                    Build your food profile and connect with other reviewers in the community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coverage Area */}
        <div className="row">
          <div className="col-12">
            <div className="coverage-card card border-0 text-white">
              <div className="card-body p-5 text-center">
                <h3 className="mb-4">Nationwide Coverage Across Lesotho</h3>
                <p className="lead mb-4">
                  We're committed to showcasing the rich culinary diversity of all 10 districts
                </p>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-unstyled text-start">
                      <li className="mb-2">🏛️ <strong>Maseru</strong> - Capital City Dining</li>
                      <li className="mb-2">🌄 <strong>Leribe</strong> - Highland Specialties</li>
                      <li className="mb-2">🏔️ <strong>Berea</strong> - Mountain View Eateries</li>
                      <li className="mb-2">🌾 <strong>Mafeteng</strong> - Farm-to-Table Fresh</li>
                      <li className="mb-2">⛰️ <strong>Mohale's Hoek</strong> - Southern Flavors</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-unstyled text-start">
                      <li className="mb-2">🏞️ <strong>Quthing</strong> - Riverside Dining</li>
                      <li className="mb-2">🗻 <strong>Qacha's Nek</strong> - Border Town Cuisine</li>
                      <li className="mb-2">🏔️ <strong>Mokhotlong</strong> - Traditional Tastes</li>
                      <li className="mb-2">⛰️ <strong>Thaba-Tseka</strong> - Cultural Delights</li>
                      <li className="mb-2">🌅 <strong>Buthe-Buthe</strong> - Northern Hospitality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="cta-card card border-0">
              <div className="card-body py-5">
                <h3 className="text-primary mb-3">Ready to Explore Lesotho's Food Scene?</h3>
                <p className="lead text-muted mb-4">
                  Join thousands of food lovers discovering and sharing their culinary adventures
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <a href="/browse" className="btn btn-primary btn-lg px-4">
                    <i className="bi bi-search me-2"></i>
                    Discover Restaurants
                  </a>
                  <a href="/all-reviews" className="btn btn-outline-primary btn-lg px-4">
                    <i className="bi bi-chat-text me-2"></i>
                    Read Community Reviews
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 1rem;
          margin: 1rem;
        }
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.3);
          border-radius: 1rem;
        }
        .hero-content {
          position: relative;
          z-index: 2;
        }
        .mission-card {
          border-radius: 1.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        .mission-icon {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          color: white;
          font-size: 2.5rem;
        }
        .value-item {
          padding: 1rem;
        }
        .feature-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 1rem;
          background: white;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,0.1) !important;
        }
        .feature-icon-wrapper {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }
        .feature-icon {
          color: white;
          font-size: 2rem;
        }
        .tech-card {
          border-radius: 1.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        .tech-items {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .tech-item {
          background: #e9ecef;
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #495057;
        }
        .step-card {
          padding: 2rem 1rem;
        }
        .step-number {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 1.5rem;
          font-weight: bold;
        }
        .coverage-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 1.5rem;
        }
        .cta-card {
          background: transparent;
        }
        @media (max-width: 768px) {
          .hero-section {
            margin: 0.5rem;
            padding: 2rem 1rem !important;
          }
          .mission-card .card-body {
            padding: 2rem 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}