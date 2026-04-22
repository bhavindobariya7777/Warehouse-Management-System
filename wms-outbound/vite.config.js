import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
//  outbound
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [
      react(),
      federation({
        name: 'wmsOutbound',
        filename: 'remoteEntry.js',
        exposes: {
          './OutboundSample': './src/components/OutboundSamplePage.jsx'
        },
        remotes: {
          sharedComponents: env.VITE_SHARED_COMPONENTS_URL || 'http://localhost:3003/assets/remoteEntry.js'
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
      port: parseInt(env.VITE_OUTBOUND_PORT) || 3002,
      host: 'localhost',
      cors: true
    },
    preview: {
      port: parseInt(env.VITE_OUTBOUND_PORT) || 3002,
      host: 'localhost',
      cors: true
    }
  }
})
