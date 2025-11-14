export interface SearchFilters {
  where: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Listing {
  id: number;
  city: string;
  title: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  image: string;
  amenities?: string[];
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

export interface User {
  id: number;
  email: string;
  name: string;
  password?: string;
  createdAt?: Date;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
}
  