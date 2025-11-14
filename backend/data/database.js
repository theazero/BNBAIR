// In-memory database for development
// In production, this would be replaced with a real database like MongoDB or PostgreSQL

export const listings = [
  {
    id: 1,
    city: 'Berlin',
    title: 'Artist Atelier Loft',
    description: 'Raw studio space for painters and mixed-medium artists. High ceilings, natural light, and plenty of space for your creative projects.',
    pricePerNight: 120,
    maxGuests: 4,
    amenities: ['WiFi', 'Kitchen', 'Workspace', 'Art supplies'],
    image: 'http://localhost:3002/artist-studio-1.jpg',
  },
  {
    id: 2,
    city: 'Marseille',
    title: 'Sunlit Painter Room',
    description: 'Mediterranean light, tall ceilings, easels included. Perfect for painters seeking inspiration by the sea.',
    pricePerNight: 90,
    maxGuests: 2,
    amenities: ['WiFi', 'Sea view', 'Easels', 'Natural light'],
    image: 'http://localhost:3002/artist-studio-2.jpg',
  },
  {
    id: 3,
    city: 'Oslo',
    title: 'Gallery Basement',
    description: 'Arched ceilings, moody vibe for installation art. Spacious underground studio with unique character.',
    pricePerNight: 110,
    maxGuests: 3,
    amenities: ['WiFi', 'Large space', 'Sound system', 'Gallery walls'],
    image: 'http://localhost:3002/artist-studio-3.jpg',
  },
  {
    id: 4,
    city: 'Edinburgh',
    title: 'Historic Writer\'s Retreat',
    description: 'Cozy attic space in the old town, perfect for writers and poets. Surrounded by centuries of history.',
    pricePerNight: 85,
    maxGuests: 2,
    amenities: ['WiFi', 'Quiet', 'Desk', 'Library'],
    image: 'http://localhost:3002/artist-studio-1.jpg',
  },
  {
    id: 5,
    city: 'Helsinki',
    title: 'Nordic Design Studio',
    description: 'Minimalist Finnish design studio with modern amenities. Perfect for designers and architects.',
    pricePerNight: 130,
    maxGuests: 3,
    amenities: ['WiFi', 'Modern kitchen', 'Design library', 'Drawing table'],
    image: 'http://localhost:3002/artist-studio-2.jpg',
  },
  {
    id: 6,
    city: 'Malmö',
    title: 'Music Production Space',
    description: 'Soundproof studio apartment with basic recording equipment. Great for musicians and producers.',
    pricePerNight: 140,
    maxGuests: 2,
    amenities: ['WiFi', 'Soundproof', 'Basic equipment', 'Quiet location'],
    image: 'http://localhost:3002/artist-studio-3.jpg',
  },
];

// Users database (in production, passwords would be properly hashed)
export const users = [];

// Bookings database
export const bookings = [];

// Helper functions to simulate database operations
export const db = {
  // Listings
  getAllListings: () => [...listings],
  getListingById: (id) => listings.find(l => l.id === parseInt(id)),
  searchListings: (city, guests) => {
    return listings.filter(l => {
      const cityMatch = city ? l.city.toLowerCase().includes(city.toLowerCase()) : true;
      const guestsMatch = guests ? l.maxGuests >= parseInt(guests) : true;
      return cityMatch && guestsMatch;
    });
  },

  // Users
  createUser: (userData) => {
    const newUser = {
      id: users.length + 1,
      ...userData,
      createdAt: new Date(),
    };
    users.push(newUser);
    return newUser;
  },
  findUserByEmail: (email) => users.find(u => u.email === email),
  getAllUsers: () => [...users],

  // Bookings
  createBooking: (bookingData) => {
    const newBooking = {
      id: bookings.length + 1,
      ...bookingData,
      createdAt: new Date(),
      status: 'confirmed',
    };
    bookings.push(newBooking);
    return newBooking;
  },
  getBookingsByUserId: (userId) => bookings.filter(b => b.userId === parseInt(userId)),
  getAllBookings: () => [...bookings],
  getBookingById: (id) => bookings.find(b => b.id === parseInt(id)),
  deleteBooking: (id) => {
    const index = bookings.findIndex(b => b.id === parseInt(id));
    if (index > -1) {
      bookings.splice(index, 1);
      return true;
    }
    return false;
  },
};

