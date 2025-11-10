import type { User } from './auth';

// Mock engineers data for admin management
const mockEngineers: User[] = [
  { id: '1', name: 'Alex Chen', email: 'alex@company.com', role: 'engineer' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'pm' },
  { id: '3', name: 'Mike Wilson', email: 'mike@company.com', role: 'engineer' },
  { id: '4', name: 'Admin User', email: 'admin@company.com', role: 'admin' },
];

export const getAllUsers = (): User[] => {
  return mockEngineers;
};

export const addUser = (user: Omit<User, 'id'>): User => {
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
  };
  mockEngineers.push(newUser);
  return newUser;
};

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const index = mockEngineers.findIndex((u) => u.id === id);
  if (index !== -1) {
    mockEngineers[index] = { ...mockEngineers[index], ...updates };
    return mockEngineers[index];
  }
  return null;
};

export const deleteUser = (id: string): boolean => {
  const index = mockEngineers.findIndex((u) => u.id === id);
  if (index !== -1) {
    mockEngineers.splice(index, 1);
    return true;
  }
  return false;
};

export const getUsersByRole = (role: User['role']): User[] => {
  return mockEngineers.filter((u) => u.role === role);
};
