import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllReviews } from '../services/api';
import { auth } from '../firebase';

export default function AllReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const user = auth.currentUser;

  async function loadAllReviews() {
    setLoading(true);
    setError('');
    
    try {
      console.log('📚 Loading all reviews...');
      const allReviews = await fetchAllReviews();
      setReviews(allReviews);
      
      if (allReviews.length === 0) {
        setError('No reviews found in the system.');
      }
    } catch (error) {
      console.error('Error loading all reviews:', error);
      setError(`Failed to load reviews: ${error.message}`);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllReviews();
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    if (timestamp.seconds) {
      return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } else {
      return new Date(timestamp).toLocaleDateString();
    }
  };

  return (
    <div className="all-reviews-page">
      {/* Page Header */}
      <div className="page-header bg-gradient-primary text-white rounded-3 p-5 mb-5">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h1 className="display-5 fw-bold mb-3">Community Reviews</h1>
            <p className="lead mb-0">
              Discover authentic experiences shared by food lovers across Lesotho
            </p>
            <p className="mb-0 opacity-75">
              {user && 'You can only edit or delete your own reviews.'}
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <button 
              className="btn btn-light btn-lg"
              onClick={loadAllReviews}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Stats Bar */}
        <div className="stats-bar row mb-4">
          <div className="col-12">
            <div className="card border-0 bg-light">
              <div className="card-body py-3">
                <div className="row text-center">
                  <div className="col-md-3">
                    <div className="stat-item">
                      <div className="stat-number text-primary fw-bold fs-3">{reviews.length}</div>
                      <div className="stat-label text-muted">Total Reviews</div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="stat-item">
                      <div className="stat-number text-success fw-bold fs-3">
                        {reviews.filter(r => r.rating >= 4).length}
                      </div>
                      <div className="stat-label text-muted">Positive Reviews</div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="stat-item">
                      <div className="stat-number text-warning fw-bold fs-3">
                        {new Set(reviews.map(r => r.userId)).size}
                      </div>
                      <div className="stat-label text-muted">Active Reviewers</div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="stat-item">
                      <div className="stat-number text-info fw-bold fs-3">
                        {new Set(reviews.map(r => r.restaurantId)).size}
                      </div>
                      <div className="stat-label text-muted">Restaurants Covered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="alert alert-warning d-flex align-items-center">
            <i className="bi bi-info-circle me-3 fs-4"></i>
            <div>{error}</div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading community reviews...</p>
          </div>
        )}

        {/* Reviews Grid */}
        {!loading && reviews.length > 0 && (
          <div className="reviews-grid">
            <div className="row g-4">
              {reviews.map((review) => (
                <div className="col-xl-4 col-lg-6 col-md-6" key={review.id}>
                  <div className="review-card card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      {/* Review Header */}
                      <div className="review-header d-flex justify-content-between align-items-start mb-3">
                        <div className="flex-grow-1">
                          <h6 className="card-title text-primary mb-2 text-truncate">
                            {review.restaurantName}
                          </h6>
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <span className="rating-badge">
                              {review.rating} ★
                            </span>
                            {user && user.uid === review.userId && (
                              <span className="badge bg-success">Your Review</span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Review Content */}
                      <p className="review-content card-text text-muted mb-3">
                        {review.body}
                      </p>
                      
                      {/* Review Footer */}
                      <div className="review-footer mt-auto">
                        <div className="user-info d-flex justify-content-between align-items-center mb-2">
                          <small className="text-muted">
                            <i className="bi bi-person me-1"></i>
                            {review.userEmail || 'Anonymous'}
                          </small>
                          <small className="text-muted">
                            {formatDate(review.createdAt)}
                          </small>
                        </div>
                        
                        {/* Action Buttons */}
                        {user && user.uid === review.userId && (
                          <div className="review-actions border-top pt-3">
                            <div className="d-flex gap-2">
                              <Link 
                                to={`/edit-review/${review.id}`}
                                state={{ review }}
                                className="btn btn-outline-primary btn-sm flex-fill"
                              >
                                <i className="bi bi-pencil me-1"></i>
                                Edit
                              </Link>
                              <Link 
                                to="/profile" 
                                className="btn btn-outline-secondary btn-sm flex-fill"
                              >
                                <i className="bi bi-person-gear me-1"></i>
                                Manage
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && reviews.length === 0 && !error && (
          <div className="empty-state text-center py-5">
            <div className="card border-0 bg-light">
              <div className="card-body py-5">
                <i className="bi bi-chat-square-text display-1 text-muted mb-3"></i>
                <h3 className="text-muted mb-3">No Reviews Yet</h3>
                <p className="text-muted mb-4">
                  Be the first to share your culinary experience and help others discover amazing restaurants!
                </p>
                <Link to="/browse" className="btn btn-primary btn-lg">
                  <i className="bi bi-search me-2"></i>
                  Browse Restaurants
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Load More Section */}
        {reviews.length > 0 && (
          <div className="load-more-section text-center mt-5">
            <button 
              className="btn btn-outline-primary"
              onClick={loadAllReviews}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              {loading ? 'Loading...' : 'Load Latest Reviews'}
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .all-reviews-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }
        .page-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          margin: 1rem;
        }
        .stats-bar {
          margin: 0 1rem;
        }
        .stat-item {
          padding: 0.5rem;
        }
        .stat-number {
          line-height: 1;
        }
        .review-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 1rem;
        }
        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,0.1) !important;
        }
        .rating-badge {
          background: #fff3cd;
          color: #856404;
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.875rem;
          font-weight: 500;
          border: 1px solid #ffeaa7;
        }
        .review-content {
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .empty-state {
          margin: 2rem 1rem;
        }
        .load-more-section {
          margin: 2rem 1rem;
        }
        @media (max-width: 768px) {
          .page-header {
            margin: 0.5rem;
            padding: 2rem 1.5rem !important;
          }
          .stats-bar {
            margin: 0 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}