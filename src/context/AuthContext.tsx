import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AsyncStorageService } from '../utills/asyncstorage';

type User = any; // strongly type if needed

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  login: (data: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const loadUser = async () => {
      await new Promise(resolve => setTimeout(resolve, 3000)); // 2-second delay
      const storedUser = await AsyncStorageService.getUser();
      if (storedUser) {
        setUser(storedUser);
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (data: User) => {
    await AsyncStorageService.setUser(data);
    setUser(data);
  };

  const logout = async () => {
    await AsyncStorageService.clearUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
