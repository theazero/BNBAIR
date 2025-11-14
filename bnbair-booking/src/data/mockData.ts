// src/data/mockData.ts

export interface Listing {
  id: number;
  city: string;
  title: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  image: string;
}

export interface Booking {
  id?: number;
  listingId: number;
  city: string;
  title: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  userId?: number | null;
  userEmail?: string;
  userName?: string;
  createdAt?: Date;
  status?: string;
}

export const listings: Listing[] = [
  {
    id: 1,
    city: 'Berlin',
    title: 'Artist Atelier Loft',
    description: 'Raw studio space for painters and mixed-medium artists.',
    pricePerNight: 120,
    maxGuests: 4,
    image: '/artist-studio-1.jpg',
  },
  {
    id: 2,
    city: 'Marseille',
    title: 'Sunlit Painter Room',
    description: 'Mediterranean light, tall ceilings, easels included.',
    pricePerNight: 90,
    maxGuests: 2,
    image: '/artist-studio-2.jpg',
  },
  {
    id: 3,
    city: 'Oslo',
    title: 'Gallery Basement',
    description: 'Arched ceilings, moody vibe for installation art.',
    pricePerNight: 110,
    maxGuests: 3,
    image: '/artist-studio-3.jpg',
  },
];

export const mockBookings: Booking[] = [];

