import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { searchRestaurants } from '../services/api';

export default function Browse() {
  const [searchTerm, setSearchTerm] = useState('restaurants');
  const [location, setLocation] = useState('Maseru');
  const [sortBy, setSortBy] = useState('best_match');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Debounced search function
  const doSearch = useCallback(async (searchLocation = location) => {
    setLoading(true);
    setError('');
    setHasSearched(true);
    
    try {
      const data = await searchRestaurants(searchTerm, searchLocation, sortBy);
      setResults(data.businesses || []);
      
      if (data.businesses && data.businesses.length === 0) {
        setError(`No restaurants found in ${searchLocation}. Try a different location.`);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search restaurants. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, sortBy, location]);

  // Auto-search when location changes (with debounce)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (location.trim() && hasSearched) {
        doSearch(location);
      }
    }, 800); // 800ms debounce

    return () => clearTimeout(timeoutId);
  }, [location, doSearch, hasSearched]);

  // Initial search on component mount
  useEffect(() => {
    doSearch();
  }, [doSearch]);

  const districtsByRegion = {
    "Northern Districts": [
      { name: 'Maseru', description: 'Capital city with diverse dining options', restaurantCount: 45 },
      { name: 'Leribe', description: 'Scenic highland restaurants and cafes', restaurantCount: 28 },
      { name: 'Berea', description: 'Traditional cuisine and local eateries', restaurantCount: 32 },
      { name: 'Buthe-Buthe', description: 'Northern gateway dining experiences', restaurantCount: 18 }
    ],
    "Southern Districts": [
      { name: 'Mafeteng', description: 'Agricultural heartland fresh dining', restaurantCount: 22 },
      { name: 'Mohale\'s Hoek', description: 'Southern charm and family recipes', restaurantCount: 15 },
      { name: 'Quthing', description: 'Riverside dining and local specialties', restaurantCount: 12 },
      { name: 'Qacha\'s Nek', description: 'Border town cultural fusion cuisine', restaurantCount: 10 }
    ],
    "Eastern Districts": [
      { name: 'Mokhotlong', description: 'Mountain retreat dining experiences', restaurantCount: 8 },
      { name: 'Thaba-Tseka', description: 'Traditional mountain food culture', restaurantCount: 11 }
    ]
  };

  const popularSearches = [
    { term: 'pizza', location: 'Maseru' },
    { term: 'fast food', location: 'Maseru' },
    { term: 'fine dining', location: 'Maseru' },
    { term: 'coffee', location: 'Maseru' },
    { term: 'african food', location: 'Maseru' },
    { term: 'chicken', location: 'Maseru' },
    { term: 'burgers', location: 'Maseru' }
  ];

  const handlePopularSearch = (term, loc) => {
    setSearchTerm(term);
    setLocation(loc);
    doSearch(loc);
  };

  const handleLocationChange = (e) => {
    const newLocation = e.target.value;
    setLocation(newLocation);
  };

  const handleDistrictSelect = (districtName) => {
    setLocation(districtName);
    doSearch(districtName);
  };

  return (
    <div className="browse-page">
      {/* Header Section */}
      <div className="page-header mb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold text-primary mb-3">
                Discover Lesotho's Culinary Treasures
              </h1>
              <p className="lead text-muted mb-4">
                Explore restaurants across all 10 districts of the Mountain Kingdom. 
                From traditional Basotho cuisine to international flavors.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Search Section */}
        <div className="search-section card border-0 shadow-lg mb-5">
          <div className="card-body p-4 p-md-5">
            <div className="row g-4 align-items-end">
              <div className="col-lg-5">
                <label className="form-label fw-semibold text-dark mb-2">
                  What are you craving?
                </label>
                <input 
                  type="text" 
                  className="form-control form-control-lg search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for pizza, burgers, traditional food..."
                />
              </div>
              <div className="col-lg-4">
                <label className="form-label fw-semibold text-dark mb-2">
                  Location in Lesotho
                  {loading && (
                    <span className="search-spinner spinner-border spinner-border-sm ms-2"></span>
                  )}
                </label>
                <input 
                  type="text" 
                  className="form-control form-control-lg location-input"
                  value={location}
                  onChange={handleLocationChange}
                  placeholder="Enter district name..."
                  list="districtSuggestions"
                />
                <datalist id="districtSuggestions">
                  {Object.values(districtsByRegion).flat().map((district, index) => (
                    <option key={index} value={district.name} />
                  ))}
                </datalist>
              </div>
              <div className="col-lg-3">
                <label className="form-label fw-semibold text-dark mb-2">Sort By</label>
                <select 
                  className="form-select form-select-lg sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="best_match">Best Match</option>
                  <option value="rating">Highest Rated</option>
                  <option value="review_count">Most Reviewed</option>
                  <option value="distance">Nearest First</option>
                </select>
              </div>
            </div>

            {/* Quick Search Actions */}
            <div className="quick-search-actions mt-4">
              <div className="row g-3">
                <div className="col-lg-6">
                  <div className="popular-searches">
                    <label className="form-label fw-semibold text-dark mb-2">
                      Popular Food Searches
                    </label>
                    <div className="d-flex flex-wrap gap-2">
                      {popularSearches.map((search, index) => (
                        <button
                          key={index}
                          type="button"
                          className="btn btn-outline-primary btn-sm search-chip"
                          onClick={() => handlePopularSearch(search.term, search.location)}
                          disabled={loading}
                        >
                          {search.term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="search-actions">
                    <button 
                      type="button" 
                      className="btn btn-primary btn-lg w-100 search-button"
                      onClick={() => doSearch()}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-search me-2"></i>
                          Search Restaurants
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Districts Grid */}
        <div className="districts-section mb-5">
          <div className="section-header text-center mb-5">
            <h2 className="display-6 fw-bold text-dark mb-3">
              Explore by District
            </h2>
            <p className="text-muted lead">
              Select a district to discover its unique dining scene
            </p>
          </div>

          {Object.entries(districtsByRegion).map(([region, districts]) => (
            <div key={region} className="region-group mb-5">
              <h3 className="region-title text-primary mb-4 pb-2 border-bottom">
                {region}
              </h3>
              <div className="row g-4">
                {districts.map((district, index) => (
                  <div key={district.name} className="col-xl-3 col-lg-4 col-md-6">
                    <div 
                      className={`district-card card border-0 h-100 ${location === district.name ? 'active' : ''}`}
                      onClick={() => handleDistrictSelect(district.name)}
                    >
                      <div className="card-body p-4">
                        <div className="district-header mb-3">
                          <h5 className="district-name fw-bold text-dark mb-2">
                            {district.name}
                          </h5>
                          <p className="district-description text-muted small mb-3">
                            {district.description}
                          </p>
                        </div>
                        <div className="district-stats d-flex justify-content-between align-items-center">
                          <span className="restaurant-count text-primary fw-semibold">
                            {district.restaurantCount} restaurants
                          </span>
                          <span className="explore-arrow text-primary">
                            <i className="bi bi-arrow-right"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="alert alert-warning alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setError('')}
            ></button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading-state text-center py-5">
            <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h5 className="text-primary mb-2">Searching Restaurants</h5>
            <p className="text-muted">
              Looking for {searchTerm} in {location}...
            </p>
          </div>
        )}

        {/* Results Section */}
        {!loading && hasSearched && (
          <div className="results-section">
            <div className="results-header d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="text-dark mb-2">
                  {results.length > 0 ? (
                    `${results.length} Restaurant${results.length !== 1 ? 's' : ''} Found in ${location}`
                  ) : (
                    `No Restaurants in ${location}`
                  )}
                </h3>
                {results.length > 0 && (
                  <p className="text-muted mb-0">
                    Showing results for "<strong>{searchTerm}</strong>" in {location}
                  </p>
                )}
              </div>
              {results.length > 0 && (
                <div className="sort-info">
                  <small className="text-muted">
                    Sorted by: {sortBy.replace('_', ' ')}
                  </small>
                </div>
              )}
            </div>

            {/* Results Grid */}
            {results.length > 0 && (
              <div className="row g-4">
                {results.map(restaurant => (
                  <div className="col-xl-4 col-lg-6" key={restaurant.id}>
                    <div className="restaurant-card card border-0 shadow-sm h-100">
                      <div className="restaurant-image position-relative">
                        {restaurant.image_url ? (
                          <img 
                            src={restaurant.image_url} 
                            className="card-img-top" 
                            alt={restaurant.name}
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop';
                            }}
                          />
                        ) : (
                          <div className="card-img-top bg-light d-flex align-items-center justify-content-center">
                            <div className="text-center text-muted p-4">
                              <i className="bi bi-building display-4 mb-2"></i>
                              <p className="mb-0">No Image Available</p>
                            </div>
                          </div>
                        )}
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="rating-badge">
                            {restaurant.rating} ★
                          </span>
                        </div>
                      </div>
                      
                      <div className="card-body p-4">
                        <div className="restaurant-header mb-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h5 className="restaurant-name text-dark mb-0">
                              {restaurant.name}
                            </h5>
                            {restaurant.price && (
                              <span className="price-level text-muted">
                                {restaurant.price}
                              </span>
                            )}
                          </div>
                          
                          <div className="categories mb-3">
                            {restaurant.categories && restaurant.categories.map((category, index) => (
                              <span key={index} className="category-tag">
                                {category.title}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="restaurant-info mb-3">
                          <p className="location text-muted small mb-2">
                            <i className="bi bi-geo-alt me-1"></i>
                            {restaurant.location.address1 && `${restaurant.location.address1}, `}
                            {restaurant.location.city}
                          </p>
                          {restaurant.phone && (
                            <p className="phone text-muted small mb-0">
                              <i className="bi bi-telephone me-1"></i>
                              {restaurant.phone}
                            </p>
                          )}
                        </div>
                        
                        <div className="restaurant-footer d-flex justify-content-between align-items-center">
                          <div className="reviews-count">
                            <small className="text-muted">
                              {restaurant.review_count} review{restaurant.review_count !== 1 ? 's' : ''}
                            </small>
                          </div>
                          <Link 
                            to={`/restaurant/${restaurant.id}`} 
                            state={{ restaurant }}
                            className="btn btn-primary btn-sm"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* No Results State */}
            {!loading && hasSearched && results.length === 0 && !error && (
              <div className="no-results text-center py-5">
                <div className="no-results-icon mb-4">
                  <i className="bi bi-search display-1 text-muted"></i>
                </div>
                <h4 className="text-muted mb-3">No restaurants found in {location}</h4>
                <p className="text-muted mb-4">
                  Try adjusting your search terms or explore other districts in Lesotho.
                </p>
                <div className="suggestions">
                  <button 
                    className="btn btn-primary me-3"
                    onClick={() => setLocation('Maseru')}
                  >
                    Search in Maseru
                  </button>
                  <button 
                    className="btn btn-outline-primary"
                    onClick={() => setSearchTerm('restaurants')}
                  >
                    Search All Restaurants
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .browse-page {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          min-height: 100vh;
        }
        .page-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 4rem 0;
        }
        .page-header .text-primary {
          color: white !important;
        }
        .page-header .text-muted {
          color: rgba(255,255,255,0.8) !important;
        }
        .search-section {
          border-radius: 1.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          margin-top: -100px;
          position: relative;
          z-index: 10;
        }
        .search-input,
        .location-input,
        .sort-select {
          border: 2px solid #e9ecef;
          border-radius: 0.75rem;
          transition: all 0.3s ease;
        }
        .search-input:focus,
        .location-input:focus,
        .sort-select:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }
        .search-chip {
          border-radius: 2rem;
          padding: 0.5rem 1rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .search-chip:hover {
          background: #667eea;
          color: white;
          transform: translateY(-1px);
        }
        .search-button {
          border-radius: 0.75rem;
          padding: 0.75rem 2rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .search-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        .search-spinner {
          width: 1rem;
          height: 1rem;
        }
        .region-title {
          font-weight: 700;
          font-size: 1.5rem;
          border-bottom: 3px solid #667eea !important;
        }
        .district-card {
          transition: all 0.3s ease;
          border-radius: 1rem;
          cursor: pointer;
          border: 2px solid transparent;
        }
        .district-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,0.1) !important;
          border-color: #667eea;
        }
        .district-card.active {
          border-color: #667eea;
          background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
        }
        .district-name {
          font-size: 1.25rem;
        }
        .district-description {
          line-height: 1.5;
          min-height: 3em;
        }
        .restaurant-count {
          font-size: 0.9rem;
        }
        .explore-arrow {
          transition: transform 0.3s ease;
        }
        .district-card:hover .explore-arrow {
          transform: translateX(3px);
        }
        .restaurant-card {
          transition: all 0.3s ease;
          border-radius: 1rem;
        }
        .restaurant-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,0.1) !important;
        }
        .restaurant-image {
          height: 200px;
          overflow: hidden;
          border-radius: 1rem 1rem 0 0;
        }
        .restaurant-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .restaurant-card:hover .restaurant-image img {
          transform: scale(1.05);
        }
        .rating-badge {
          background: rgba(255,255,255,0.95);
          color: #ffc107;
          padding: 0.5rem 0.75rem;
          border-radius: 2rem;
          font-weight: 600;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
        }
        .category-tag {
          background: #e9ecef;
          color: #495057;
          padding: 0.25rem 0.75rem;
          border-radius: 2rem;
          font-size: 0.75rem;
          font-weight: 500;
          margin-right: 0.5rem;
          margin-bottom: 0.5rem;
          display: inline-block;
        }
        .loading-state,
        .no-results {
          background: white;
          border-radius: 1rem;
          padding: 4rem 2rem;
        }
        @media (max-width: 768px) {
          .page-header {
            padding: 3rem 0;
            text-align: center;
          }
          .search-section {
            margin-top: -50px;
          }
          .district-card {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
}