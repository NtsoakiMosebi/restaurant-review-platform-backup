import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { deleteReview, fetchUserReviews } from '../services/api';

export default function Profile() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');
  const user = auth.currentUser;

  // Test backend connection
  const testBackendConnection = async () => {
    try {
      const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';
      const response = await fetch(`${API_BASE}/api/health`);
      if (response.ok) {
        setBackendStatus('connected');
        return true;
      } else {
        setBackendStatus('failed');
        return false;
      }
    } catch (error) {
      console.error('Backend connection test failed:', error);
      setBackendStatus('failed');
      return false;
    }
  };

  async function loadMyReviews() {
    if (!user) return;
    
    setLoading(true);
    setError('');
    
    // First test backend connection
    const isBackendConnected = await testBackendConnection();
    
    if (!isBackendConnected) {
      setError('Backend server is not running. Please start your backend server on port 4000.');
      setLoading(false);
      return;
    }

    try {
      console.log('Loading reviews for user:', user.uid);
      
      const userReviews = await fetchUserReviews(user.uid);
      console.log('Fetched reviews:', userReviews);
      
      setReviews(userReviews);
      
      if (userReviews.length === 0) {
        setError('No reviews found. Start by reviewing some restaurants!');
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
      setError('Failed to load reviews. Please try again.');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMyReviews();
  }, [user]);

  async function handleDelete(reviewId) {
    if (!user || !reviewId) return;
    
    if (!window.confirm('Are you sure you want to delete this review? This action cannot be undone.')) return;
    
    try {
      const token = await user.getIdToken();
      await deleteReview(token, reviewId);
      await loadMyReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      alert('Error deleting review. Please try again.');
    }
  }

  if (!user) {
    return (
      <div className="alert alert-warning text-center py-4">
        <i className="bi bi-exclamation-triangle me-2"></i>
        Please sign in to see your reviews.
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header bg-gradient-primary text-white rounded-3 p-5 mb-5">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h1 className="display-5 fw-bold mb-2">My Restaurant Reviews</h1>
            <p className="lead mb-0">Welcome back, {user.email}!</p>
            <p className="mb-0 opacity-75">Manage and track all your culinary experiences in one place</p>
          </div>
          <div className="col-md-4 text-md-end">
            <div className="stats-card bg-white text-dark rounded-3 p-3 d-inline-block">
              <div className="stats-number display-6 fw-bold text-primary">{reviews.length}</div>
              <div className="stats-label">Total Reviews</div>
            </div>
          </div>
        </div>
      </div>

      {/* Backend Status */}
      {backendStatus === 'failed' && (
        <div className="alert alert-danger d-flex align-items-center">
          <i className="bi bi-server me-3 fs-4"></i>
          <div>
            <strong>Backend Connection Issue</strong>
            <p className="mb-0 mt-1">
              Cannot connect to the backend server. Please make sure your backend is running on port 4000.
              <br />
              <small className="text-muted">Run: <code>node server.js</code> in your backend directory</small>
            </p>
          </div>
        </div>
      )}
      
      {/* Error Message */}
      {error && backendStatus === 'connected' && (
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
          <p className="text-muted">
            {backendStatus === 'checking' ? 'Checking backend connection...' : 'Loading your reviews...'}
          </p>
        </div>
      )}
      
      {/* No Reviews State */}
      {!loading && reviews.length === 0 && backendStatus === 'connected' && !error && (
        <div className="empty-state text-center py-5">
          <i className="bi bi-chat-square-text display-1 text-muted mb-3"></i>
          <h3 className="text-muted mb-3">No Reviews Yet</h3>
          <p className="text-muted mb-4">You haven't written any reviews yet. Browse restaurants and share your experiences!</p>
          <a href="/browse" className="btn btn-primary btn-lg">
            <i className="bi bi-search me-2"></i>
            Browse Restaurants
          </a>
        </div>
      )}
      
      {/* Reviews List */}
      {reviews.length > 0 && (
        <div className="reviews-section">
          <div className="section-header d-flex justify-content-between align-items-center mb-4">
            <h3 className="text-primary mb-0">
              <i className="bi bi-journal-text me-2"></i>
              My Reviews
              <span className="badge bg-primary ms-2 fs-6">{reviews.length}</span>
            </h3>
            <button 
              className="btn btn-outline-primary"
              onClick={loadMyReviews}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh
            </button>
          </div>
          
          <div className="reviews-grid">
            {reviews.map((review) => (
              <div className="review-card card border-0 shadow-sm mb-4" key={review.id}>
                <div className="card-body p-4">
                  <div className="review-header d-flex justify-content-between align-items-start mb-3">
                    <div className="flex-grow-1">
                      <h5 className="card-title text-primary mb-2">
                        {review.restaurantName || `Restaurant: ${review.restaurantId}`}
                      </h5>
                      <div className="d-flex align-items-center flex-wrap gap-2">
                        <span className="rating-badge">
                          {review.rating} ★ Rating
                        </span>
                        <small className="text-muted">
                          Review ID: {review.id.substring(0, 8)}...
                        </small>
                      </div>
                    </div>
                    <button 
                      className="btn btn-outline-danger btn-sm ms-3"
                      onClick={() => handleDelete(review.id)}
                      title="Delete this review"
                    >
                      <i className="bi bi-trash me-1"></i>
                      Delete
                    </button>
                  </div>
                  
                  <div className="review-content bg-light p-3 rounded mb-3">
                    <p className="card-text mb-0">{review.body}</p>
                  </div>
                  
                  <div className="review-footer d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      <i className="bi bi-calendar me-1"></i>
                      <strong>Reviewed on:</strong> {review.createdAt ? 
                        new Date(review.createdAt.seconds * 1000).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : 
                        'Recently'
                      }
                    </small>
                    <small className="text-muted">
                      <i className="bi bi-person me-1"></i>
                      <strong>By:</strong> {review.userEmail || user.email}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Debug Information */}
      <div className="debug-info card border-0 bg-light mt-5">
        <div className="card-body p-4">
          <h6 className="text-muted mb-3">
            <i className="bi bi-gear me-2"></i>
            System Information
          </h6>
          <div className="row">
            <div className="col-md-6">
              <ul className="list-unstyled">
                <li className="mb-2">
                  <strong>User ID:</strong> 
                  <code className="ms-2">{user.uid}</code>
                </li>
                <li className="mb-2">
                  <strong>Backend URL:</strong> 
                  <code className="ms-2">{process.env.REACT_APP_API_BASE || 'http://localhost:4000'}</code>
                </li>
              </ul>
            </div>
            <div className="col-md-6">
              <ul className="list-unstyled">
                <li className="mb-2">
                  <strong>Backend Status:</strong>
                  <span className={`badge ms-2 ${
                    backendStatus === 'connected' ? 'bg-success' : 
                    backendStatus === 'failed' ? 'bg-danger' : 'bg-warning'
                  }`}>
                    {backendStatus}
                  </span>
                </li>
                <li className="mb-0">
                  <strong>Reviews Count:</strong> 
                  <span className="badge bg-primary ms-2">{reviews.length}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-page {
          max-width: 1200px;
          margin: 0 auto;
        }
        .profile-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .stats-card {
          min-width: 150px;
          text-align: center;
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.1);
        }
        .stats-number {
          line-height: 1;
        }
        .stats-label {
          font-size: 0.875rem;
          color: #6c757d;
          font-weight: 500;
        }
        .empty-state {
          background: #f8f9fa;
          border-radius: 1rem;
          margin: 2rem 0;
        }
        .review-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .review-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15) !important;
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
        .section-header {
          padding-bottom: 1rem;
          border-bottom: 2px solid #e9ecef;
        }
        .review-content {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-left: 4px solid #007bff;
        }
        .debug-info {
          border-radius: 1rem;
        }
      `}</style>
    </div>
  );
}