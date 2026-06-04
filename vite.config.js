import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [
      react()
    ],
    server: {
      port: mode === 'test' ? 3001 : 3000,
      strictPort: true,
      host: '0.0.0.0'
    },
    build: {
      outDir: 'build',
      sourcemap: mode !== 'prod' // Generate sourcemaps for dev/test only
    },
    define: {
      __ENV__: JSON.stringify(env.VITE_APP_ENV),
      __API_URL__: JSON.stringify(env.VITE_API_URL),
      __DEBUG__: env.VITE_DEBUG === 'true'
    }
  }
})

