export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: 'admin' | 'client';
  createdAt: string;
}

export type ServiceType = 'move-in' | 'move-out' | 'regular' | 'deep';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id?: string;
  userId: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  size: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}
