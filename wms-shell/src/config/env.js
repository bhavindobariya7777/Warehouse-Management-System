// Environment Configuration Utility
// This file provides a centralized way to access environment variables

export const config = {
  // App Information
  app: {
    name: import.meta.env.VITE_APP_NAME || 'AI4WMS',
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    environment: import.meta.env.VITE_APP_ENV || import.meta.env.MODE || 'development',
  },

  // Remote URLs for Module Federation
  remotes: {
    inboundApp: import.meta.env.VITE_INBOUND_APP_URL,
    outboundApp: import.meta.env.VITE_OUTBOUND_APP_URL,
    sharedComponents: import.meta.env.VITE_SHARED_COMPONENTS_URL,
  },

  // API Configuration
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000,
  },

  // Feature Flags
  features: {
    notifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS === 'true',
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
  },

  // Development helpers
  isDevelopment: import.meta.env.MODE === 'development',
  isProduction: import.meta.env.MODE === 'production',
  
  // Ports (for development)
  ports: {
    shell: parseInt(import.meta.env.VITE_SHELL_PORT) || 3000,
    inbound: parseInt(import.meta.env.VITE_INBOUND_PORT) || 3001,
    outbound: parseInt(import.meta.env.VITE_OUTBOUND_PORT) || 3002,
    shared: parseInt(import.meta.env.VITE_SHARED_PORT) || 3003,
  }
};

// Debug logging in development
if (config.isDevelopment && config.features.debugMode) {
  console.log('🔧 AI4WMS Configuration:', config);
}

export default config;