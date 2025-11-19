export interface SearchFilters {
  where: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Listing {
  _id: string;  // MongoDB ObjectId
  id?: string;  // Alias for _id
  city: string;
  title: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  image: string;
  amenities?: string[];
}

export interface Booking {
  id?: string;
  listingId: string;  // MongoDB ObjectId
  city: string;
  title: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  userId?: string | null;
  userEmail?: string;
  userName?: string;
  createdAt?: Date;
  status?: string;
}

export interface User {
  id: string;  // MongoDB ObjectId
  email: string;
  name: string;
  password?: string;
  createdAt?: Date;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
}
  