const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

// Get all reviews (for reading others' reviews)
export async function fetchAllReviews() {
  try {
    console.log('📚 Fetching all reviews');
    
    const response = await fetch(`${API_BASE}/api/reviews`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`✅ Found ${data.length} total reviews`);
    return data;
  } catch (error) {
    console.error('Error fetching all reviews:', error);
    throw new Error(`Failed to fetch reviews: ${error.message}`);
  }
}

// Get single review by ID
export async function fetchReviewById(reviewId) {
  try {
    console.log('📄 Fetching review:', reviewId);
    
    const response = await fetch(`${API_BASE}/api/reviews/single/${reviewId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Found review:', data.id);
    return data;
  } catch (error) {
    console.error('Error fetching review:', error);
    throw new Error(`Failed to fetch review: ${error.message}`);
  }
}

// Update review
export async function updateReview(token, reviewId, updateData) {
  try {
    console.log('✏️ Updating review:', reviewId);
    console.log('Update data:', updateData);
    
    const response = await fetch(`${API_BASE}/api/reviews/${reviewId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Review updated successfully:', result);
    return result;
  } catch (error) {
    console.error('Error updating review:', error);
    throw new Error(`Failed to update review: ${error.message}`);
  }
}

// Get user reviews
export async function fetchUserReviews(userId) {
  try {
    const response = await fetch(`${API_BASE}/api/reviews/user/${userId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return [];
  }
}

// Get restaurant reviews
export async function fetchReviewsByRestaurant(restaurantId) {
  try {
    const response = await fetch(`${API_BASE}/api/reviews/restaurant/${restaurantId}`);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
}

// Create review
export async function createReview(token, reviewData) {
  try {
    const response = await fetch(`${API_BASE}/api/reviews`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(reviewData)
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Create review error:', error);
    throw new Error(`Failed to create review: ${error.message}`);
  }
}

// Delete review
export async function deleteReview(token, id) {
  try {
    const response = await fetch(`${API_BASE}/api/reviews/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Delete review error:', error);
    throw new Error(`Failed to delete review: ${error.message}`);
  }
}

// Search restaurants (Yelp API or mock data)
const YELP_API_KEY = process.env.REACT_APP_YELP_API_KEY || 'your-yelp-api-key-here';
const YELP_BASE_URL = 'https://api.yelp.com/v3';

// Enhanced mock data with restaurants across Lesotho districts
const MOCK_RESTAURANTS = [
  // Maseru Restaurants
  {
    id: 'metro-fast-food-maseru',
    name: 'Metro Fast Food',
    image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    rating: 4.2,
    review_count: 128,
    price: '$$',
    location: {
      address1: 'Kingsway Street',
      city: 'Maseru',
      state: 'LS',
      zip_code: '100',
      country: 'LS'
    },
    categories: [{ title: 'Fast Food' }, { title: 'Burgers' }],
    phone: '+266 2232 1234',
    coordinates: { latitude: -29.3100, longitude: 27.4800 },
    hours: [{ is_open_now: true }],
    transactions: ['pickup', 'delivery']
  },
  {
    id: 'victoria-hotel-restaurant',
    name: 'Victoria Hotel Restaurant',
    image_url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop',
    rating: 4.5,
    review_count: 89,
    price: '$$$',
    location: {
      address1: 'Kingsway Road',
      city: 'Maseru',
      state: 'LS',
      zip_code: '100',
      country: 'LS'
    },
    categories: [{ title: 'Fine Dining' }, { title: 'International' }],
    phone: '+266 2231 5678',
    coordinates: { latitude: -29.3110, longitude: 27.4780 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'reservations']
  },
  {
    id: 'lancers-inn-maseru',
    name: 'Lancer\'s Inn',
    image_url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=400&h=300&fit=crop',
    rating: 4.0,
    review_count: 67,
    price: '$$',
    location: {
      address1: 'Pioneer Road',
      city: 'Maseru',
      state: 'LS',
      zip_code: '100',
      country: 'LS'
    },
    categories: [{ title: 'Pub Food' }, { title: 'Bar' }],
    phone: '+266 2232 9012',
    coordinates: { latitude: -29.3120, longitude: 27.4820 },
    hours: [{ is_open_now: false }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'lihaqq-restaurant',
    name: 'Lihaqq Restaurant',
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    rating: 4.3,
    review_count: 156,
    price: '$$',
    location: {
      address1: 'Moshoeshoe Road',
      city: 'Maseru',
      state: 'LS',
      zip_code: '100',
      country: 'LS'
    },
    categories: [{ title: 'African' }, { title: 'Local Cuisine' }],
    phone: '+266 2234 3456',
    coordinates: { latitude: -29.3090, longitude: 27.4790 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'delivery']
  },

  // Leribe Restaurants
  {
    id: 'leribe-lodge',
    name: 'Leribe Lodge Restaurant',
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    rating: 4.0,
    review_count: 45,
    price: '$$',
    location: {
      address1: 'Main Street',
      city: 'Leribe',
      state: 'LS',
      zip_code: '300',
      country: 'LS'
    },
    categories: [{ title: 'African' }, { title: 'Local Cuisine' }],
    phone: '+266 2245 6789',
    coordinates: { latitude: -28.8700, longitude: 28.0450 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'hlotse-grill',
    name: 'Hlotse Grill House',
    image_url: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=400&h=300&fit=crop',
    rating: 4.3,
    review_count: 67,
    price: '$$',
    location: {
      address1: 'Hlotse Road',
      city: 'Leribe',
      state: 'LS',
      zip_code: '300',
      country: 'LS'
    },
    categories: [{ title: 'Grill' }, { title: 'Barbecue' }],
    phone: '+266 2245 7890',
    coordinates: { latitude: -28.8750, longitude: 28.0500 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'leribe-bakery',
    name: 'Leribe Fresh Bakery & Cafe',
    image_url: 'https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop',
    rating: 4.1,
    review_count: 52,
    price: '$',
    location: {
      address1: 'Market Street',
      city: 'Leribe',
      state: 'LS',
      zip_code: '300',
      country: 'LS'
    },
    categories: [{ title: 'Bakery' }, { title: 'Cafe' }],
    phone: '+266 2245 8901',
    coordinates: { latitude: -28.8720, longitude: 28.0480 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },

  // Berea Restaurants
  {
    id: 'berea-bistro',
    name: 'Berea Mountain Bistro',
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    rating: 4.1,
    review_count: 52,
    price: '$$',
    location: {
      address1: 'Teyateyaneng Road',
      city: 'Berea',
      state: 'LS',
      zip_code: '200',
      country: 'LS'
    },
    categories: [{ title: 'Cafe' }, { title: 'Bakery' }],
    phone: '+266 2238 4567',
    coordinates: { latitude: -29.1500, longitude: 27.7500 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'berea-garden-restaurant',
    name: 'Berea Garden Restaurant',
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    rating: 4.4,
    review_count: 38,
    price: '$$$',
    location: {
      address1: 'Garden Lane',
      city: 'Berea',
      state: 'LS',
      zip_code: '200',
      country: 'LS'
    },
    categories: [{ title: 'Garden Dining' }, { title: 'International' }],
    phone: '+266 2238 5678',
    coordinates: { latitude: -29.1480, longitude: 27.7520 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'reservations']
  },

  // Mafeteng Restaurants
  {
    id: 'mafeteng-kitchen',
    name: 'Mafeteng Traditional Kitchen',
    image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
    rating: 4.4,
    review_count: 38,
    price: '$',
    location: {
      address1: 'Station Road',
      city: 'Mafeteng',
      state: 'LS',
      zip_code: '400',
      country: 'LS'
    },
    categories: [{ title: 'Traditional' }, { title: 'African' }],
    phone: '+266 2270 1234',
    coordinates: { latitude: -29.8220, longitude: 27.2370 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in']
  },
  {
    id: 'mafeteng-grill',
    name: 'Mafeteng Chicken Grill',
    image_url: 'https://images.unsplash.com/photo-1606755962773-d324e74534a2?w=400&h=300&fit=crop',
    rating: 4.0,
    review_count: 42,
    price: '$$',
    location: {
      address1: 'Main Road',
      city: 'Mafeteng',
      state: 'LS',
      zip_code: '400',
      country: 'LS'
    },
    categories: [{ title: 'Grill' }, { title: 'Chicken' }],
    phone: '+266 2270 2345',
    coordinates: { latitude: -29.8200, longitude: 27.2350 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },

  // Mohale's Hoek Restaurants
  {
    id: 'mohales-cafe',
    name: 'Mohale\'s Hoek Cafe',
    image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    rating: 3.9,
    review_count: 29,
    price: '$',
    location: {
      address1: 'Main Street',
      city: 'Mohale\'s Hoek',
      state: 'LS',
      zip_code: '500',
      country: 'LS'
    },
    categories: [{ title: 'Cafe' }, { title: 'Breakfast' }],
    phone: '+266 2275 5678',
    coordinates: { latitude: -30.1510, longitude: 27.4760 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'mohales-riverside',
    name: 'Mohale\'s Riverside Restaurant',
    image_url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=300&fit=crop',
    rating: 4.2,
    review_count: 35,
    price: '$$',
    location: {
      address1: 'Riverside Drive',
      city: 'Mohale\'s Hoek',
      state: 'LS',
      zip_code: '500',
      country: 'LS'
    },
    categories: [{ title: 'Riverside Dining' }, { title: 'Local Cuisine' }],
    phone: '+266 2275 6789',
    coordinates: { latitude: -30.1490, longitude: 27.4780 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in']
  },

  // Quthing Restaurants
  {
    id: 'quthing-riverside',
    name: 'Quthing Riverside Restaurant',
    image_url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=300&fit=crop',
    rating: 4.2,
    review_count: 41,
    price: '$$',
    location: {
      address1: 'Riverside Drive',
      city: 'Quthing',
      state: 'LS',
      zip_code: '600',
      country: 'LS'
    },
    categories: [{ title: 'Seafood' }, { title: 'Grill' }],
    phone: '+266 2278 9012',
    coordinates: { latitude: -30.4000, longitude: 27.7000 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in']
  },
  {
    id: 'quthing-mountain-view',
    name: 'Quthing Mountain View Cafe',
    image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    rating: 4.0,
    review_count: 28,
    price: '$$',
    location: {
      address1: 'Mountain Road',
      city: 'Quthing',
      state: 'LS',
      zip_code: '600',
      country: 'LS'
    },
    categories: [{ title: 'Cafe' }, { title: 'Scenic View' }],
    phone: '+266 2278 0123',
    coordinates: { latitude: -30.3980, longitude: 27.7020 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },

  // Qacha's Nek Restaurants
  {
    id: 'qachas-mountain-view',
    name: 'Qacha\'s Nek Mountain View',
    image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    rating: 4.6,
    review_count: 33,
    price: '$$$',
    location: {
      address1: 'Mountain Road',
      city: 'Qacha\'s Nek',
      state: 'LS',
      zip_code: '700',
      country: 'LS'
    },
    categories: [{ title: 'Fine Dining' }, { title: 'International' }],
    phone: '+266 2292 3456',
    coordinates: { latitude: -30.1150, longitude: 28.6890 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'reservations']
  },
  {
    id: 'qachas-border-cafe',
    name: 'Qacha\'s Border Cafe',
    image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    rating: 3.8,
    review_count: 25,
    price: '$',
    location: {
      address1: 'Border Post Road',
      city: 'Qacha\'s Nek',
      state: 'LS',
      zip_code: '700',
      country: 'LS'
    },
    categories: [{ title: 'Cafe' }, { title: 'Quick Bites' }],
    phone: '+266 2292 4567',
    coordinates: { latitude: -30.1170, longitude: 28.6910 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },

  // Mokhotlong Restaurants
  {
    id: 'mokhotlong-highlands',
    name: 'Mokhotlong Highlands Inn',
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    rating: 4.0,
    review_count: 26,
    price: '$$',
    location: {
      address1: 'Highlands Road',
      city: 'Mokhotlong',
      state: 'LS',
      zip_code: '800',
      country: 'LS'
    },
    categories: [{ title: 'Lodge Dining' }, { title: 'Local Cuisine' }],
    phone: '+266 2295 6789',
    coordinates: { latitude: -29.2890, longitude: 29.0670 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in']
  },
  {
    id: 'mokhotlong-river-lodge',
    name: 'Mokhotlong River Lodge',
    image_url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=300&fit=crop',
    rating: 4.3,
    review_count: 31,
    price: '$$$',
    location: {
      address1: 'River Side',
      city: 'Mokhotlong',
      state: 'LS',
      zip_code: '800',
      country: 'LS'
    },
    categories: [{ title: 'Lodge' }, { title: 'Fine Dining' }],
    phone: '+266 2295 7890',
    coordinates: { latitude: -29.2870, longitude: 29.0650 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'reservations']
  },

  // Thaba-Tseka Restaurants
  {
    id: 'thaba-tseka-tavern',
    name: 'Thaba-Tseka Mountain Tavern',
    image_url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=400&h=300&fit=crop',
    rating: 3.8,
    review_count: 31,
    price: '$',
    location: {
      address1: 'Central Street',
      city: 'Thaba-Tseka',
      state: 'LS',
      zip_code: '900',
      country: 'LS'
    },
    categories: [{ title: 'Tavern' }, { title: 'Local Food' }],
    phone: '+266 2298 1234',
    coordinates: { latitude: -29.5220, longitude: 28.6080 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in']
  },
  {
    id: 'thaba-tseka-bakery',
    name: 'Thaba-Tseka Fresh Bakery',
    image_url: 'https://images.unsplash.com/photo-1555507036-ab794f27d2e9?w=400&h=300&fit=crop',
    rating: 4.1,
    review_count: 22,
    price: '$',
    location: {
      address1: 'Market Street',
      city: 'Thaba-Tseka',
      state: 'LS',
      zip_code: '900',
      country: 'LS'
    },
    categories: [{ title: 'Bakery' }, { title: 'Cafe' }],
    phone: '+266 2298 2345',
    coordinates: { latitude: -29.5200, longitude: 28.6100 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },

  // Buthe-Buthe Restaurants
  {
    id: 'buthe-buthe-border-cafe',
    name: 'Buthe-Buthe Border Cafe',
    image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    rating: 4.1,
    review_count: 47,
    price: '$$',
    location: {
      address1: 'Border Road',
      city: 'Buthe-Buthe',
      state: 'LS',
      zip_code: '1000',
      country: 'LS'
    },
    categories: [{ title: 'Cafe' }, { title: 'International' }],
    phone: '+266 2242 5678',
    coordinates: { latitude: -28.7660, longitude: 28.2490 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'takeaway']
  },
  {
    id: 'buthe-buthe-mountain-inn',
    name: 'Buthe-Buthe Mountain Inn',
    image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    rating: 4.4,
    review_count: 39,
    price: '$$$',
    location: {
      address1: 'Mountain View Road',
      city: 'Buthe-Buthe',
      state: 'LS',
      zip_code: '1000',
      country: 'LS'
    },
    categories: [{ title: 'Inn' }, { title: 'Fine Dining' }],
    phone: '+266 2242 6789',
    coordinates: { latitude: -28.7680, longitude: 28.2510 },
    hours: [{ is_open_now: true }],
    transactions: ['dine-in', 'reservations']
  }
];

export async function searchRestaurants(term = 'restaurants', location = 'Maseru', sortBy = 'best_match') {
  if (YELP_API_KEY && YELP_API_KEY !== 'your-yelp-api-key-here') {
    try {
      const response = await fetch(
        `${YELP_BASE_URL}/businesses/search?term=${encodeURIComponent(term)}&location=${encodeURIComponent(location)}&sort_by=${sortBy}&limit=20`,
        {
          headers: {
            Authorization: `Bearer ${YELP_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Yelp API error: ${response.status}`);
      }

      const data = await response.json();
      return {
        businesses: data.businesses || [],
        total: data.total || 0,
        region: data.region
      };
    } catch (error) {
      console.error('Yelp API failed, using mock data:', error);
      return getMockRestaurants(term, location);
    }
  } else {
    return getMockRestaurants(term, location);
  }
}

// Helper function for mock data search
function getMockRestaurants(term, location) {
  const searchTerm = term.toLowerCase();
  const searchLocation = location.toLowerCase();
  
  const filteredRestaurants = MOCK_RESTAURANTS.filter(restaurant => {
    const matchesTerm = 
      restaurant.name.toLowerCase().includes(searchTerm) ||
      restaurant.categories.some(cat => cat.title.toLowerCase().includes(searchTerm)) ||
      searchTerm === 'restaurants'; // Show all if searching for generic "restaurants"
    
    const matchesLocation = 
      restaurant.location.city.toLowerCase().includes(searchLocation) ||
      restaurant.location.state.toLowerCase().includes(searchLocation) ||
      searchLocation === 'lesotho'; // Show all if searching for Lesotho
    
    return matchesTerm && matchesLocation;
  });

  // Simulate API delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        businesses: filteredRestaurants.length > 0 ? filteredRestaurants : [],
        total: filteredRestaurants.length,
        region: { center: { longitude: 27.4833, latitude: -29.3167 } }
      });
    }, 600);
  });
}

export async function getRestaurantDetails(id) {
  if (YELP_API_KEY && YELP_API_KEY !== 'your-yelp-api-key-here') {
    try {
      const response = await fetch(`${YELP_BASE_URL}/businesses/${id}`, {
        headers: {
          Authorization: `Bearer ${YELP_API_KEY}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Yelp API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch restaurant details from Yelp:', error);
      return MOCK_RESTAURANTS.find(r => r.id === id) || null;
    }
  } else {
    return MOCK_RESTAURANTS.find(r => r.id === id) || null;
  }
}