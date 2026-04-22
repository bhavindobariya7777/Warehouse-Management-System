import { createContext, useContext, useState, useEffect } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Centered Loading Component
const CenteredLoading = ({ message = "Loading Application..." }) => (
  <Box
    sx={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      gap: 3
    }}
  >
    <CircularProgress 
      size={60} 
      sx={{ 
        color: 'white',
        filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.3))'
      }} 
    />
    <Typography 
      variant="h6" 
      sx={{ 
        color: 'white',
        fontWeight: 600,
        textAlign: 'center',
        textShadow: '0px 2px 4px rgba(0,0,0,0.3)'
      }}
    >
      {message}
    </Typography>
    <Typography 
      variant="body2" 
      sx={{ 
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        textShadow: '0px 1px 2px rgba(0,0,0,0.3)'
      }}
    >
      Please wait while we prepare your workspace...
    </Typography>
  </Box>
);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const savedUser = localStorage.getItem('ai4wms_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('ai4wms_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    
    // Mock authentication - replace with real API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === 'admin' && credentials.password === 'password') {
          const userData = {
            id: '1',
            username: credentials.username,
            name: 'Administrator',
            email: 'admin@ai4wms.com',
            role: 'admin',
            permissions: ['read', 'write', 'delete', 'admin'],
            loginTime: new Date().toISOString()
          };
          
          setUser(userData);
          localStorage.setItem('ai4wms_user', JSON.stringify(userData));
          setLoading(false);
          resolve(userData);
        } else {
          setLoading(false);
          reject(new Error('Invalid username or password'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ai4wms_user');
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  // Show centered loading during initial app load
  if (loading && !user) {
    return <CenteredLoading />;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};