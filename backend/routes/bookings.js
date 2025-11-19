import express from 'express';
import Booking from '../models/Booking.js';
import Listing from '../models/Listing.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// GET all bookings - now returns all bookings (for guest users too)
router.get('/', async (req, res) => {
  try {
    // Return all bookings without authentication requirement
    // In production, you'd want to filter by user or require authentication
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// GET bookings by user ID (protected)
router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    // Check if user is requesting their own bookings
    if (req.user.id !== req.params.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const bookings = await Booking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// GET booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    res.json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// POST create new booking
router.post('/', async (req, res) => {
  try {
    const { listingId, city, title, checkIn, checkOut, guests, totalPrice, userEmail, userName } = req.body;
    
    // Validate required fields
    if (!listingId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Verify listing exists
    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    
    // Create booking
    const newBooking = new Booking({
      listingId,
      city: city || listing.city,
      title: title || listing.title,
      checkIn,
      checkOut,
      guests: parseInt(guests),
      totalPrice,
      userEmail: userEmail || 'guest@example.com',
      userName: userName || 'Guest User',
      userId: req.user?.id || null, // If authenticated
      status: 'confirmed',
    });
    
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// DELETE booking
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    // Check if user owns this booking
    if (booking.userId && booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

export default router;
