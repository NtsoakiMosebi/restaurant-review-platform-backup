import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { fetchReviewsByRestaurant, createReview } from '../services/api';
import { auth } from '../firebase';

export default function RestaurantDetail() {
  const { id } = useParams();
  const location = useLocation();
  const restaurant = location.state?.restaurant || null;
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const user = auth.currentUser;

  async function loadReviews() {
    setLoading(true);
    try {
      const data = await fetchReviewsByRestaurant(id);
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReviews();
  }, [id]);

  async function submitReview(e) {
    e.preventDefault();
    
    if (!user) {
      alert('Please sign in to post a review');
      return;
    }
    
    if (!body.trim()) {
      setSubmitError('Please write a review before submitting.');
      return;
    }
    
    setSubmitting(true);
    setSubmitError('');
    
    try {
      console.log('🔄 Starting review submission...');
      
      const token = await user.getIdToken();
      console.log('✅ Got Firebase ID token');
      
      const payload = { 
        restaurantId: id, 
        restaurantName: restaurant?.name || 'Unknown Restaurant',
        rating: Number(rating), 
        body: body.trim(),
        userId: user.uid,
        userEmail: user.email
      };
      
      console.log('📦 Payload:', payload);
      
      const result = await createReview(token, payload);
      console.log('✅ Review created successfully:', result);
      
      // Reset form
      setBody('');
      setRating(5);
      setSubmitError('');
      
      // Reload reviews
      await loadReviews();
      
      // Show success message
      alert('Review submitted successfully!');
      
    } catch (error) {
      console.error('❌ Error submitting review:', error);
      setSubmitError(`Failed to submit review: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  }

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
    <div className="restaurant-detail">
      {/* Restaurant Header */}
      <div className="restaurant-header bg-gradient-dark text-white rounded-3 p-5 mb-4 position-relative overflow-hidden">
        <div className="bg-overlay"></div>
        <div className="position-relative">
          <h1 className="display-4 fw-bold mb-2">{restaurant?.name || 'Restaurant Details'}</h1>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="rating-badge">
              {restaurant?.rating} ★ ({restaurant?.review_count || 0} reviews)
            </span>
            {restaurant?.price && (
              <span className="price-badge">{restaurant.price}</span>
            )}
          </div>
        </div>
      </div>

      {restaurant && (
        <div className="restaurant-card card border-0 shadow-lg mb-5">
          <div className="row g-0">
            <div className="col-md-4">
              {restaurant.image_url ? (
                <img 
                  src={restaurant.image_url} 
                  className="img-fluid rounded-start h-100" 
                  alt={restaurant.name}
                  style={{ objectFit: 'cover', minHeight: '300px' }}
                />
              ) : (
                <div className="d-flex align-items-center justify-content-center bg-light h-100 min-h-300">
                  <div className="text-center text-muted">
                    <i className="bi bi-image fs-1 mb-2 d-block"></i>
                    <span>No Image Available</span>
                  </div>
                </div>
              )}
            </div>
            <div className="col-md-8">
              <div className="card-body p-4">
                <div className="restaurant-info">
                  <div className="categories mb-3">
                    {restaurant.categories && restaurant.categories.map((category, index) => (
                      <span key={index} className="category-tag">
                        {category.title}
                      </span>
                    ))}
                  </div>

                  <div className="info-grid">
                    <div className="info-item">
                      <i className="bi bi-geo-alt text-primary me-2"></i>
                      <div>
                        <strong>Location</strong>
                        <p className="mb-0">
                          {restaurant.location.address1 && `${restaurant.location.address1}, `}
                          {restaurant.location.city}, {restaurant.location.state} {restaurant.location.zip_code}
                        </p>
                      </div>
                    </div>

                    {restaurant.phone && (
                      <div className="info-item">
                        <i className="bi bi-telephone text-success me-2"></i>
                        <div>
                          <strong>Contact</strong>
                          <p className="mb-0">{restaurant.phone}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Form */}
      {user ? (
        <div className="review-form-card card border-0 shadow-sm mb-5">
          <div className="card-header bg-transparent border-0 py-4">
            <h4 className="mb-0 text-primary">
              <i className="bi bi-pencil-square me-2"></i>
              Share Your Experience
            </h4>
          </div>
          <div className="card-body p-4">
            {submitError && (
              <div className="alert alert-danger d-flex align-items-center">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {submitError}
              </div>
            )}
            
            <form onSubmit={submitReview}>
              <div className="row g-4">
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Rating</label>
                  <select 
                    className="form-select rating-select" 
                    value={rating} 
                    onChange={(e) => setRating(e.target.value)}
                    required
                    disabled={submitting}
                  >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Good</option>
                    <option value="2">2 - Fair</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>
                <div className="col-md-9">
                  <label className="form-label fw-semibold">Your Review *</label>
                  <textarea 
                    className="form-control review-textarea" 
                    value={body} 
                    onChange={(e) => setBody(e.target.value)}
                    rows="4"
                    placeholder="Tell us about your dining experience... What did you like? What could be improved?"
                    required
                    disabled={submitting}
                    minLength="10"
                  />
                  <div className="form-text text-end">
                    {body.length}/10 minimum characters
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <button 
                  className="btn btn-primary btn-lg px-4" 
                  type="submit"
                  disabled={submitting || !body.trim() || body.trim().length < 10}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Submitting Review...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send me-2"></i>
                      Submit Review
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div className="alert alert-info d-flex align-items-center">
          <i className="bi bi-info-circle me-2 fs-5"></i>
          <div>
            <strong>Want to share your experience?</strong> Please sign in to write a review and help others discover great places.
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <div className="reviews-section card border-0 shadow-sm">
        <div className="card-header bg-transparent border-0 py-4">
          <h4 className="mb-0 text-primary">
            <i className="bi bi-chat-text me-2"></i>
            Customer Reviews 
            <span className="badge bg-primary ms-2 fs-6">{reviews.length}</span>
          </h4>
        </div>
        <div className="card-body p-4">
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}>
                <span className="visually-hidden">Loading reviews...</span>
              </div>
              <p className="text-muted">Loading reviews...</p>
            </div>
          )}
          
          {!loading && reviews.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-chat-square-text display-1 text-muted mb-3"></i>
              <h5 className="text-muted">No Reviews Yet</h5>
              <p className="text-muted">Be the first to share your experience at this restaurant!</p>
            </div>
          )}
          
          <div className="reviews-grid">
            {reviews.map(review => (
              <div className="review-card card border-0 shadow-sm mb-4" key={review.id}>
                <div className="card-body p-4">
                  <div className="review-header d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className="rating-display">
                        <span className="rating-stars">{'★'.repeat(review.rating)}</span>
                        <span className="rating-value ms-2">{review.rating}/5</span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="user-info mb-1">
                        <strong className="text-primary">{review.userEmail || `User ${review.userId?.substring(0, 8)}`}</strong>
                        {user && user.uid === review.userId && (
                          <span className="badge bg-success ms-2">Your Review</span>
                        )}
                      </div>
                      <small className="text-muted">
                        {formatDate(review.createdAt)}
                      </small>
                    </div>
                  </div>
                  
                  <p className="review-content mb-0">{review.body}</p>
                  
                  {user && user.uid === review.userId && (
                    <div className="review-actions mt-3 pt-3 border-top">
                      <a 
                        href={`/edit-review/${review.id}`}
                        className="btn btn-outline-primary btn-sm me-2"
                      >
                        <i className="bi bi-pencil me-1"></i>
                        Edit
                      </a>
                      <a 
                        href="/profile" 
                        className="btn btn-outline-secondary btn-sm"
                      >
                        <i className="bi bi-person-gear me-1"></i>
                        Manage
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .restaurant-detail {
          max-width: 1200px;
          margin: 0 auto;
        }
        .restaurant-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
        }
        .bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.3);
        }
        .rating-badge {
          background: rgba(255,255,255,0.2);
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.3);
        }
        .price-badge {
          background: rgba(255,255,255,0.2);
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.3);
        }
        .min-h-300 {
          min-height: 300px;
        }
        .category-tag {
          background: #e9ecef;
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-size: 0.875rem;
          margin-right: 0.5rem;
          margin-bottom: 0.5rem;
          display: inline-block;
        }
        .info-grid {
          display: grid;
          gap: 1.5rem;
        }
        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        .review-textarea {
          resize: vertical;
          min-height: 120px;
        }
        .rating-select {
          border: 2px solid #e9ecef;
          border-radius: 0.5rem;
          transition: all 0.3s ease;
        }
        .rating-select:focus {
          border-color: #007bff;
          box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25);
        }
        .review-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .review-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15) !important;
        }
        .rating-stars {
          color: #ffc107;
          font-size: 1.2rem;
        }
        .rating-value {
          font-weight: 600;
          color: #495057;
        }
        .review-content {
          line-height: 1.6;
          color: #495057;
        }
      `}</style>
    </div>
  );
}