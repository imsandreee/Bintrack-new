import { User, UserRole } from '../types';
import { MOCK_USERS } from '../constants';

// Simulated delay to mimic API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock database for users (starting with constants, but mutable in memory for this session)
let usersDb = [...MOCK_USERS];

export const login = async (email: string, password: string): Promise<User> => {
  await delay(800);
  
  // In a real app, we would hash passwords. Here we just check if the user exists.
  // For demo purposes, any password works if the email matches.
  const user = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Simulate token storage
  localStorage.setItem('bintrack_user', JSON.stringify(user));
  return user;
};

export const register = async (name: string, email: string, password: string, role: UserRole): Promise<User> => {
  await delay(1000);

  const existingUser = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    throw new Error('Email already registered');
  }

  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    role,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
  };

  usersDb.push(newUser);
  localStorage.setItem('bintrack_user', JSON.stringify(newUser));
  
  return newUser;
};

export const logout = async (): Promise<void> => {
  await delay(200);
  localStorage.removeItem('bintrack_user');
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem('bintrack_user');
  return stored ? JSON.parse(stored) : null;
};