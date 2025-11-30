import { Bin, BinStatus, Report, UserRole, User } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Renalyn Roxas', email: 'admin@bintrack.com', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=admin', joinedDate: '2023-01-15' },
  { id: '2', name: 'Sandree Antang', email: 'collector@bintrack.com', role: UserRole.COLLECTOR, avatar: 'https://i.pravatar.cc/150?u=collector', joinedDate: '2023-02-20' },
  { id: '3', name: 'Mary Mirafuente', email: 'citizen@bintrack.com', role: UserRole.CITIZEN, avatar: 'https://i.pravatar.cc/150?u=citizen', joinedDate: '2023-03-10' },
  { id: '4', name: 'John Benedict Aquino', email: 'dev@bintrack.com', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=dev', joinedDate: '2023-01-10' },
  { id: '5', name: 'Jan Mishael Dueñas', email: 'analyst@bintrack.com', role: UserRole.COLLECTOR, avatar: 'https://i.pravatar.cc/150?u=analyst', joinedDate: '2023-04-05' },
];

export const MOCK_BINS: Bin[] = [
  { id: 'B-101', location: 'Central Park North', fillLevel: 95, weight: 45.2, maxWeight: 50, status: BinStatus.FULL, lastCollection: '2023-10-25 08:00', coordinates: { x: 20, y: 30 }, temperature: 28, battery: 85 },
  { id: 'B-102', location: 'Main St. Plaza', fillLevel: 45, weight: 12.5, maxWeight: 60, status: BinStatus.NORMAL, lastCollection: '2023-10-26 09:30', coordinates: { x: 50, y: 50 }, temperature: 26, battery: 92 },
  { id: 'B-103', location: 'University Gate', fillLevel: 82, weight: 38.0, maxWeight: 50, status: BinStatus.NEAR_FULL, lastCollection: '2023-10-24 14:15', coordinates: { x: 70, y: 20 }, temperature: 29, battery: 45 },
  { id: 'B-104', location: 'Market District', fillLevel: 15, weight: 5.5, maxWeight: 80, status: BinStatus.NORMAL, lastCollection: '2023-10-26 11:00', coordinates: { x: 30, y: 70 }, temperature: 25, battery: 98 },
  { id: 'B-105', location: 'Residential Area A', fillLevel: 98, weight: 48.9, maxWeight: 50, status: BinStatus.FULL, lastCollection: '2023-10-23 16:45', coordinates: { x: 80, y: 80 }, temperature: 31, battery: 76 },
  { id: 'B-106', location: 'Bus Terminal', fillLevel: 65, weight: 35.2, maxWeight: 70, status: BinStatus.NEAR_FULL, lastCollection: '2023-10-25 10:20', coordinates: { x: 40, y: 40 }, temperature: 27, battery: 88 },
];

export const MOCK_REPORTS: Report[] = [
  { id: 'R-001', citizenName: 'John Doe', type: 'Overflowing', description: 'Bin at Market District is overflowing onto the street.', date: '2023-10-26', status: 'PENDING', location: 'Market District' },
  { id: 'R-002', citizenName: 'Jane Smith', type: 'Damaged Bin', description: 'Lid is broken on bin B-102.', date: '2023-10-25', status: 'RESOLVED', location: 'Main St. Plaza' },
  { id: 'R-003', citizenName: 'Mike Ross', type: 'Bad Odor', description: 'Strong smell coming from bin near school.', date: '2023-10-27', status: 'PENDING', location: 'University Gate' },
];