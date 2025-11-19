import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Listing from '../models/Listing.js';

dotenv.config();

const sampleListings = [
  {
    city: 'Berlin',
    title: 'Artist Atelier Loft',
    description: 'Raw studio space for painters and mixed-medium artists. High ceilings, natural light, and plenty of space for your creative projects.',
    pricePerNight: 120,
    maxGuests: 4,
    amenities: ['WiFi', 'Kitchen', 'Workspace', 'Art supplies'],
    image: 'http://localhost:3002/artist-studio-1.jpg',
  },
  {
    city: 'Marseille',
    title: 'Sunlit Painter Room',
    description: 'Mediterranean light, tall ceilings, easels included. Perfect for painters seeking inspiration by the sea.',
    pricePerNight: 90,
    maxGuests: 2,
    amenities: ['WiFi', 'Sea view', 'Easels', 'Natural light'],
    image: 'http://localhost:3002/artist-studio-2.jpg',
  },
  {
    city: 'Oslo',
    title: 'Gallery Basement',
    description: 'Arched ceilings, moody vibe for installation art. Spacious underground studio with unique character.',
    pricePerNight: 110,
    maxGuests: 3,
    amenities: ['WiFi', 'Large space', 'Sound system', 'Gallery walls'],
    image: 'http://localhost:3002/artist-studio-3.jpg',
  },
  {
    city: 'Edinburgh',
    title: 'Historic Writer\'s Retreat',
    description: 'Cozy attic space in the old town, perfect for writers and poets. Surrounded by centuries of history.',
    pricePerNight: 85,
    maxGuests: 2,
    amenities: ['WiFi', 'Quiet', 'Desk', 'Library'],
    image: 'http://localhost:3002/artist-studio-1.jpg',
  },
  {
    city: 'Helsinki',
    title: 'Nordic Design Studio',
    description: 'Minimalist Finnish design studio with modern amenities. Perfect for designers and architects.',
    pricePerNight: 130,
    maxGuests: 3,
    amenities: ['WiFi', 'Modern kitchen', 'Design library', 'Drawing table'],
    image: 'http://localhost:3002/artist-studio-2.jpg',
  },
  {
    city: 'Malmö',
    title: 'Music Production Space',
    description: 'Soundproof studio apartment with basic recording equipment. Great for musicians and producers.',
    pricePerNight: 140,
    maxGuests: 2,
    amenities: ['WiFi', 'Soundproof', 'Basic equipment', 'Quiet location'],
    image: 'http://localhost:3002/artist-studio-3.jpg',
  },
];

async function seedListings() {
  try {
    console.log('🌱 Starting database seed...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing listings
    await Listing.deleteMany({});
    console.log('🗑️  Cleared existing listings');
    
    // Insert sample listings
    const createdListings = await Listing.insertMany(sampleListings);
    console.log(`✅ Created ${createdListings.length} listings`);
    
    console.log('\n📝 Sample listings:');
    createdListings.forEach(listing => {
      console.log(`  - ${listing.title} in ${listing.city} (${listing.pricePerNight}€/night)`);
    });
    
    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedListings();

