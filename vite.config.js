import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Custom plugin to serve notes.md from the root in Dev, and copy it to dist in Build
const notesPlugin = () => {
  return {
    name: 'notes-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/notes.md') {
          const notesPath = path.resolve(__dirname, 'notes.md');
          if (fs.existsSync(notesPath)) {
            res.setHeader('Content-Type', 'text/markdown');
            res.end(fs.readFileSync(notesPath));
            return;
          }
        }
        next();
      });
    },
    generateBundle() {
      const notesPath = path.resolve(__dirname, 'notes.md');
      if (fs.existsSync(notesPath)) {
        this.emitFile({
          type: 'asset',
          fileName: 'notes.md',
          source: fs.readFileSync(notesPath)
        });
      }
    }
  }
}

export default defineConfig({
  plugins: [react(), notesPlugin()],
})
