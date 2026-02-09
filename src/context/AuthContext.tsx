import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../utils/api';
import { adminWebSocket } from '../utils/websocket';
import type { Admin, AuthContextType } from '../types/admin';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedAdmin = localStorage.getItem('admin');
    const token = localStorage.getItem('accessToken');

    if (storedAdmin && token) {
      try {
        const adminData = JSON.parse(storedAdmin);
        setAdmin(adminData);
        setIsAuthenticated(true);

        // Connect WebSocket
        adminWebSocket.connect(token).catch((error) => {
          console.error('WebSocket connection failed:', error);
        });
      } catch (error) {
        console.error('Error restoring session:', error);
        localStorage.removeItem('admin');
        localStorage.removeItem('accessToken');
      }
    }
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authAPI.login(username, password);

      if (response.data.success) {
        const { accessToken, refreshToken, admin } = response.data.data;

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('admin', JSON.stringify(admin));

        setAdmin(admin);
        setIsAuthenticated(true);

        // Connect WebSocket
        await adminWebSocket.connect(accessToken);

        console.log('✓ Login successful');
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed';
      console.error('❌ Login error:', message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authAPI.logout();
      localStorage.removeItem('admin');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setAdmin(null);
      setIsAuthenticated(false);
      adminWebSocket.disconnect();
      console.log('✓ Logout successful');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        isLoading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};


