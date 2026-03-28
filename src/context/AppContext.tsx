import React, { createContext, useContext, useState, ReactNode } from 'react';
import { complaints as initialComplaints, notifications as initialNotifications, workers as initialWorkers, type Complaint, type Worker, type Notification, type UserRole } from '@/data/mockData';

interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

interface AppContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  complaints: Complaint[];
  setComplaints: React.Dispatch<React.SetStateAction<Complaint[]>>;
  workers: Worker[];
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [complaintList, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [notifs, setNotifications] = useState<Notification[]>(initialNotifications);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      document.documentElement.classList.toggle('dark', !prev);
      return !prev;
    });
  };

  return (
    <AppContext.Provider value={{
      user, setUser,
      complaints: complaintList, setComplaints,
      workers: initialWorkers,
      notifications: notifs, setNotifications,
      darkMode, toggleDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
