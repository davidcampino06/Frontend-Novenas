import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Identificador de cada publicación: la app lo compara con /version.json para avisar
// "Hay una versión nueva de la app".
const build = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) || new Date().toISOString()

function versionFile(): Plugin {
  return {
    name: 'novena-version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build }) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versionFile()],
  define: { __APP_BUILD__: JSON.stringify(build) },
})
