import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
// shared
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isDev = mode === 'development'
  
  return {
    plugins: [
      react(),
      federation({
        name: 'wmsShared',
        filename: 'remoteEntry.js',
        exposes: {
          './Button': './src/components/Button.jsx',
          './TextField': './src/components/TextField.jsx',
          './Dropdown': './src/components/Dropdown.jsx',
          './Drawer': './src/components/Drawer.jsx',
          './DataTable': './src/components/DataTable.jsx'
        },
        shared: {
          'react': { singleton: true, eager: true, requiredVersion: false },
          'react-dom': { singleton: true, eager: true, requiredVersion: false },
          '@mui/material': { singleton: true, eager: true, requiredVersion: false },
          '@emotion/react': { singleton: true, eager: true, requiredVersion: false },
          '@emotion/styled': { singleton: true, eager: true, requiredVersion: false }
        }
      })
    ],
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      cssCodeSplit: false
    },
    server: {
      port: parseInt(env.VITE_SHARED_PORT) || 3003,
      host: 'localhost',
      cors: true
    },
    preview: {
      port: parseInt(env.VITE_SHARED_PORT) || 3003,
      host: 'localhost',
      cors: true
    }
  }
})
