import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box, CircularProgress, Typography } from '@mui/material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AppHeader from './components/AppHeader';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import LoginForm from './components/LoginForm';
import LandingPage from './components/LandingPage';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

// Lazy load micro-frontends and sample pages
const InboundSample = lazy(() => import('inboundApp/InboundSample'));
const OutboundSample = lazy(() => import('outboundApp/OutboundSample'));

// Loading component for micro-frontends
const LoadingFallback = ({ message }) => (
  <Box 
    display="flex" 
    flexDirection="column" 
    alignItems="center" 
    justifyContent="center" 
    minHeight="60vh"
    width="80vw"
    gap={3}
    sx={{ 
      p: 4,
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
      borderRadius: 2,
      margin: 3,
    }}
  >
    <CircularProgress 
      size={48} 
      sx={{ 
        color: 'primary.main',
        filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.1))'
      }} 
    />
    <Typography 
      variant="h6" 
      color="primary.main"
      sx={{ 
        fontWeight: 600,
        textAlign: 'center'
      }}
    >
      {message}
    </Typography>
    <Typography 
      variant="body2" 
      color="textSecondary"
      sx={{ 
        textAlign: 'center',
        maxWidth: 400
      }}
    >
      Please wait while we load the module. This may take a few moments for the first time.
    </Typography>
  </Box>
);

// Settings placeholder component
const SettingsContent = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h4" gutterBottom>
      System Settings
    </Typography>
    <Typography variant="body1" color="textSecondary">
      Application settings and configuration will be available here.
    </Typography>
  </Box>
);


const AdminContent = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h4" gutterBottom>
      Administration
    </Typography>
    <Typography variant="body1" color="textSecondary">
      Administrative features coming soon...
    </Typography>
  </Box>
);

const AppContent = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) {
    return <LoginForm />;
  }

  const getTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Dashboard';
      case '/inbound/sample':
        return 'Inbound Sample Page';
      case '/outbound/sample':
        return 'Outbound Sample Page';
      default:
        return 'Page Not Found';
    }
  };

  const getBreadcrumbs = () => {
    switch (location.pathname) {
      case '/inbound/sample':
        return [ { label: 'Inbound Sample Page', path: '/inbound/sample' }];
      case '/outbound/sample':
        return [{ label: 'Outbound Sample Page', path: '/outbound/sample' }]; 
      default:
        return [];
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <AppHeader />
      <Sidebar 
        onMenuClick={(path) => navigate(path)} 
        selectedItem={location.pathname} 
      />
      <MainContent 
        title={getTitle()}
        breadcrumbs={getBreadcrumbs()}
      >
        <Routes>
          <Route path="/" element={<LandingPage onNavigate={(path) => navigate(path)} />} />
          <Route 
            path="/inbound/sample" 
            element={
              <Suspense fallback={<LoadingFallback message="Loading Inbound Sample Page..." />}>
                <InboundSample />
              </Suspense>
            } 
          />
          <Route 
            path="/outbound/sample" 
            element={
              <Suspense fallback={<LoadingFallback message="Loading Outbound Sample Page..." />}>
                <OutboundSample />
              </Suspense>
            } 
          />
          {/* 404 page for unmatched routes */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </MainContent>
    </Box>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
