import express from 'express';
import Listing from '../models/Listing.js';

const router = express.Router();

// GET all listings with optional search
router.get('/', async (req, res) => {
  try {
    const { city, guests } = req.query;
    
    let query = {};
    
    // Add city filter if provided
    if (city) {
      query.city = { $regex: city, $options: 'i' }; // Case-insensitive search
    }
    
    // Add guests filter if provided
    if (guests) {
      query.maxGuests = { $gte: parseInt(guests) };
    }
    
    const listings = await Listing.find(query).sort({ createdAt: -1 });
    res.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// GET listing by ID
router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }
    
    res.json(listing);
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
});

// Search listings (alternative endpoint)
router.post('/search', async (req, res) => {
  try {
    const { city, guests, checkIn, checkOut } = req.body;
    
    let query = {};
    
    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }
    
    if (guests) {
      query.maxGuests = { $gte: parseInt(guests) };
    }
    
    // In a real app, you'd also check availability based on checkIn/checkOut dates
    const listings = await Listing.find(query);
    res.json(listings);
  } catch (error) {
    console.error('Error searching listings:', error);
    res.status(500).json({ error: 'Failed to search listings' });
  }
});

export default router;

