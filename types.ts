export enum UserRole {
  ADMIN = 'ADMIN',
  COLLECTOR = 'COLLECTOR',
  CITIZEN = 'CITIZEN'
}

export enum BinStatus {
  NORMAL = 'NORMAL',
  NEAR_FULL = 'NEAR_FULL',
  FULL = 'FULL'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedDate?: string;
}

export interface Bin {
  id: string;
  location: string;
  fillLevel: number; // 0 to 100
  weight: number; // Current weight in kg
  maxWeight: number; // Max capacity in kg
  status: BinStatus;
  lastCollection: string;
  coordinates: { x: number; y: number }; // Percentage for mock map
  temperature?: number; // IoT sensor data
  battery?: number; // IoT sensor battery
}

export interface Report {
  id: string;
  citizenName: string;
  type: string;
  description: string;
  date: string;
  status: 'PENDING' | 'RESOLVED';
  location?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}