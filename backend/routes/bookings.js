import express from 'express';
import { db } from '../data/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// GET all bookings (protected route - requires authentication)
router.get('/', authenticateToken, (req, res) => {
  try {
    // If user is authenticated, return only their bookings
    const userId = req.user?.id;
    
    if (userId) {
      const userBookings = db.getBookingsByUserId(userId);
      return res.json(userBookings);
    }
    
    // Admin could see all bookings
    const bookings = db.getAllBookings();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// GET bookings by user ID
router.get('/user/:userId', authenticateToken, (req, res) => {
  try {
    // Check if user is requesting their own bookings
    if (req.user.id !== parseInt(req.params.userId)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const bookings = db.getBookingsByUserId(req.params.userId);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// GET booking by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const booking = db.getBookingById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    // Check if user owns this booking
    if (booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// POST create new booking
router.post('/', (req, res) => {
  try {
    const { listingId, checkIn, checkOut, guests, totalPrice, userEmail, userName } = req.body;
    
    // Validate required fields
    if (!listingId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Verify listing exists
    const listing = db.getListingById(listingId);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    
    // Create booking
    const bookingData = {
      listingId: parseInt(listingId),
      city: listing.city,
      title: listing.title,
      checkIn,
      checkOut,
      guests: parseInt(guests),
      totalPrice,
      userEmail: userEmail || 'guest@example.com',
      userName: userName || 'Guest User',
      userId: req.user?.id || null, // If authenticated
    };
    
    const newBooking = db.createBooking(bookingData);
    res.status(201).json(newBooking);
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// DELETE booking
router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const booking = db.getBookingById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    // Check if user owns this booking
    if (booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const deleted = db.deleteBooking(req.params.id);
    
    if (deleted) {
      res.json({ message: 'Booking deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete booking' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

export default router;

