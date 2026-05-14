import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Custom plugin to serve root-level /frames as a static directory
function serveFrames() {
  const framesDir = path.resolve(__dirname, 'frames')
  return {
    name: 'serve-frames',
    configureServer(server) {
      server.middlewares.use('/frames', (req, res, next) => {
        // Decode the URL and strip the /frames prefix
        const filePath = path.join(framesDir, decodeURIComponent(req.url))
        fs.access(filePath, fs.constants.F_OK, (err) => {
          if (err) return next()
          const ext = path.extname(filePath).toLowerCase()
          const mimeTypes = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png' }
          res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream')
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
          fs.createReadStream(filePath).pipe(res)
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveFrames()],
  server: {
    host: true,
    allowedHosts: true
  }


})

