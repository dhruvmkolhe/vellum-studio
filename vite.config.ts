import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// @ts-expect-error -- local ESM build helper without type declarations
import { generateSeoFiles } from './scripts/generate-seo-files.mjs'
// @ts-expect-error -- local ESM build helper without type declarations
import { prerenderSeo } from './scripts/prerender-seo.mjs'

function seoBuildPlugin(): Plugin {
  return {
    name: 'studio-peek-seo-build',
    apply: 'build',
    buildStart() {
      generateSeoFiles()
    },
    closeBundle() {
      prerenderSeo()
    },
  }
}

// https://vite.dev/config/
export default defineConfig(async ({ command, mode }) => {
  const plugins = [react(), tailwindcss(), seoBuildPlugin()]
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
