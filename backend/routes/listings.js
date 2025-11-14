import express from 'express';
import { db } from '../data/database.js';

const router = express.Router();

// GET all listings
router.get('/', (req, res) => {
  try {
    const { city, guests } = req.query;
    
    if (city || guests) {
      const results = db.searchListings(city, guests);
      return res.json(results);
    }
    
    const listings = db.getAllListings();
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// GET listing by ID
router.get('/:id', (req, res) => {
  try {
    const listing = db.getListingById(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
});

// Search listings (alternative endpoint)
router.post('/search', (req, res) => {
  try {
    const { city, guests, checkIn, checkOut } = req.body;
    const results = db.searchListings(city, guests);
    
    // In a real app, you'd also check availability based on checkIn/checkOut dates
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search listings' });
  }
});

export default router;

