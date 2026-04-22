import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
// shell
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [
      react(),
      federation({
        name: 'wmsShell',
        remotes: {
          inboundApp: env.VITE_INBOUND_APP_URL || 'http://localhost:3001/assets/remoteEntry.js',
          outboundApp: env.VITE_OUTBOUND_APP_URL || 'http://localhost:3002/assets/remoteEntry.js',
          sharedComponents: env.VITE_SHARED_COMPONENTS_URL || 'http://localhost:3003/assets/remoteEntry.js'
        },
        shared: {
          'react': { singleton: true },
          'react-dom': { singleton: true },
          '@mui/material': { singleton: true },
          '@emotion/react': { singleton: true },
          '@emotion/styled': { singleton: true }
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
      port: parseInt(env.VITE_SHELL_PORT) || 3000,
      host: 'localhost',
      strictPort: true,
      cors: true
    },
    preview: {
      port: parseInt(env.VITE_SHELL_PORT) || 3000,
      host: 'localhost',
      strictPort: true,
      cors: true
    }
  }
})
