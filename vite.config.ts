import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(async ({ command, mode }) => {
  const plugins = [react(), tailwindcss()]
  // Only inject JSX source-location tags during local dev server, never in production builds
  if (command === 'serve') {
    try {
      // @ts-expect-error -- optional local dev helper without type declarations
      const m = await import('./.vite-source-tags.js')
      plugins.push(m.sourceTags())
    } catch {
      // Optional dev helper not present
    }
  }

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_'])
  const processEnvDefines: Record<string, string> = {}
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value)
  }

  return {
    plugins,
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-motion': ['framer-motion'],
          },
        },
      },
    },
  }
})
