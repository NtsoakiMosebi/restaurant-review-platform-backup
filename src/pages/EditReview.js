import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { updateReview, fetchReviewById } from '../services/api';
import { auth } from '../firebase';

export default function EditReview() {
  const { reviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [review, setReview] = useState(location.state?.review || null);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const user = auth.currentUser;

  useEffect(() => {
    const loadReview = async () => {
      if (!review && reviewId) {
        setLoading(true);
        try {
          const reviewData = await fetchReviewById(reviewId);
          setReview(reviewData);
          setRating(reviewData.rating);
          setBody(reviewData.body || '');
        } catch (error) {
          console.error('Error loading review:', error);
          setError(`Failed to load review: ${error.message}`);
        } finally {
          setLoading(false);
        }
      } else if (review) {
        setRating(review.rating);
        setBody(review.body || '');
      }
    };

    loadReview();
  }, [review, reviewId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please sign in to update reviews');
      return;
    }

    if (!body.trim()) {
      setError('Please write a review before submitting.');
      return;
    }

    if (review.userId !== user.uid) {
      setError('You can only edit your own reviews.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = await user.getIdToken();
      await updateReview(token, reviewId, {
        rating: Number(rating),
        body: body.trim()
      });

      alert('Review updated successfully!');
      navigate('/profile');
    } catch (error) {
      console.error('Error updating review:', error);
      setError(`Failed to update review: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state text-center py-5">
        <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted">Loading your review...</p>
      </div>
    );
  }

  if (error && !loading) {
    return (
      <div className="error-state">
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center p-5">
            <i className="bi bi-exclamation-triangle display-1 text-danger mb-3"></i>
            <h4 className="text-danger mb-3">Error Loading Review</h4>
            <p className="text-muted mb-4">{error}</p>
            <button 
              className="btn btn-primary btn-lg" 
              onClick={() => navigate('/profile')}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="not-found-state">
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center p-5">
            <i className="bi bi-search display-1 text-warning mb-3"></i>
            <h4 className="text-warning mb-3">Review Not Found</h4>
            <p className="text-muted mb-4">The review you're trying to edit doesn't exist or may have been deleted.</p>
            <button 
              className="btn btn-primary btn-lg" 
              onClick={() => navigate('/profile')}
            >
              <i className="bi bi-person me-2"></i>
              Back to Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-review-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Header */}
            <div className="page-header text-center mb-5">
              <h1 className="display-5 fw-bold text-primary mb-3">
                <i className="bi bi-pencil-square me-3"></i>
                Edit Your Review
              </h1>
              <p className="lead text-muted">
                Update your experience at <strong className="text-dark">{review.restaurantName}</strong>
              </p>
            </div>

            {/* Edit Form */}
            <div className="edit-form-card card border-0 shadow-lg">
              <div className="card-body p-4 p-md-5">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center">
                    <i className="bi bi-exclamation-triangle me-3 fs-5"></i>
                    <div>{error}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Rating Selection */}
                  <div className="rating-section mb-4">
                    <label className="form-label fw-semibold fs-5 text-dark mb-3">
                      <i className="bi bi-star me-2 text-warning"></i>
                      Your Rating
                    </label>
                    <div className="rating-options">
                      <select 
                        className="form-select form-select-lg rating-select" 
                        value={rating} 
                        onChange={(e) => setRating(e.target.value)}
                        required
                        disabled={submitting}
                      >
                        <option value="5">★★★★★ - Excellent</option>
                        <option value="4">★★★★☆ - Very Good</option>
                        <option value="3">★★★☆☆ - Good</option>
                        <option value="2">★★☆☆☆ - Fair</option>
                        <option value="1">★☆☆☆☆ - Poor</option>
                      </select>
                    </div>
                  </div>

                  {/* Review Text */}
                  <div className="review-section mb-4">
                    <label className="form-label fw-semibold fs-5 text-dark mb-3">
                      <i className="bi bi-chat-text me-2 text-primary"></i>
                      Your Review
                    </label>
                    <textarea 
                      className="form-control review-textarea" 
                      value={body} 
                      onChange={(e) => setBody(e.target.value)}
                      rows="6"
                      placeholder="Share your updated experience... What stood out? Any recommendations?"
                      required
                      disabled={submitting}
                      minLength="10"
                    />
                    <div className="form-text d-flex justify-content-between align-items-center mt-2">
                      <span>Minimum 10 characters required</span>
                      <span className={body.length < 10 ? 'text-danger' : 'text-success'}>
                        {body.length}/10
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="action-buttons d-flex gap-3 pt-4 border-top">
                    <button 
                      type="submit"
                      className="btn btn-primary btn-lg px-4 flex-fill"
                      disabled={submitting || !body.trim() || body.trim().length < 10}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Updating Review...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Update Review
                        </>
                      )}
                    </button>

                    <button 
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-4"
                      onClick={() => navigate('/profile')}
                      disabled={submitting}
                    >
                      <i className="bi bi-x-circle me-2"></i>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Preview Card */}
            <div className="preview-card card border-0 bg-light mt-4">
              <div className="card-body p-4">
                <h6 className="text-muted mb-3">
                  <i className="bi bi-eye me-2"></i>
                  Preview
                </h6>
                <div className="preview-content">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong className="text-primary">{review.restaurantName}</strong>
                    <span className="badge bg-warning text-dark">
                      {rating} ★
                    </span>
                  </div>
                  <p className="text-muted mb-0 preview-text">
                    {body || 'Your review will appear here...'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .edit-review-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
          padding: 2rem 0;
        }
        .page-header {
          padding: 2rem 0;
        }
        .edit-form-card {
          border-radius: 1rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        .rating-select {
          border: 2px solid #e9ecef;
          border-radius: 0.75rem;
          font-size: 1.1rem;
          padding: 0.75rem 1rem;
          transition: all 0.3s ease;
        }
        .rating-select:focus {
          border-color: #007bff;
          box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25);
        }
        .review-textarea {
          border: 2px solid #e9ecef;
          border-radius: 0.75rem;
          font-size: 1rem;
          resize: vertical;
          min-height: 150px;
          transition: all 0.3s ease;
        }
        .review-textarea:focus {
          border-color: #007bff;
          box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25);
        }
        .action-buttons {
          flex-wrap: wrap;
        }
        .preview-card {
          border-radius: 1rem;
        }
        .preview-text {
          line-height: 1.6;
          font-style: italic;
        }
        .loading-state, .error-state, .not-found-state {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 768px) {
          .action-buttons .btn {
            flex: 1 1 100%;
            margin-bottom: 0.5rem;
          }
          .edit-review-page {
            padding: 1rem 0;
          }
        }
      `}</style>
    </div>
  );
}