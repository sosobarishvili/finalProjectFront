import { createContext, useState, useEffect, useContext } from 'react';
import type { ReactNode } from 'react'; // Add 'type' keyword
import axios from '../api/axiosConfig'; // Use the central axios config

// Define the User type based on your Prisma schema
interface User {
  id: string;
  name: string | null;
  email: string | null;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This function checks if a session already exists when the app loads
    const checkAuthStatus = async () => {
      try {
        const response = await axios.get<User>('/auth/me');
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  const logout = async () => {
    try {
      await axios.post('/auth/logout');
      setUser(null);
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};