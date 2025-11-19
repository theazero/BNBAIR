// API service for communicating with backend
import { Listing, Booking, User, AuthResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api';

// Helper function for fetch requests
async function fetchJSON<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('authToken');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }
  
  return response.json();
}

// Listings API
export const listingsAPI = {
  getAll: () => fetchJSON<Listing[]>('/listings'),
  
  getById: (id: string) => fetchJSON<Listing>(`/listings/${id}`),  // MongoDB ObjectId
  
  search: (city?: string, guests?: number) => {
    const params = new URLSearchParams();
    if (city) params.append('city', city);
    if (guests) params.append('guests', guests.toString());
    return fetchJSON<Listing[]>(`/listings?${params.toString()}`);
  },
};

// Bookings API
export const bookingsAPI = {
  getAll: () => fetchJSON<Booking[]>('/bookings'),
  
  getById: (id: string) => fetchJSON<Booking>(`/bookings/${id}`),  // MongoDB ObjectId
  
  create: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => 
    fetchJSON<Booking>('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    }),
  
  delete: (id: number) => 
    fetchJSON<{ message: string }>(`/bookings/${id}`, {
      method: 'DELETE',
    }),
};

// Auth API
export const authAPI = {
  register: (userData: { email: string; password: string; name: string }) =>
    fetchJSON<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  
  login: (credentials: { email: string; password: string }) =>
    fetchJSON<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  
  verify: () => fetchJSON<{ user: Omit<User, 'password'> }>('/auth/verify'),
  
  logout: (): void => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
};

// Auth helpers
export const auth = {
  setToken: (token: string): void => {
    localStorage.setItem('authToken', token);
  },
  
  getToken: (): string | null => {
    return localStorage.getItem('authToken');
  },
  
  setUser: (user: Omit<User, 'password'>): void => {
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  getUser: (): Omit<User, 'password'> | null => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },
};

