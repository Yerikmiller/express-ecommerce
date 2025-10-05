import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';
const app = express();

// Middleware
app.use(express.json());

// API Routes
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express API!' });
});

if (isProduction) {
  // In production, serve static files from the dist/client directory
  const staticPath = path.join(process.cwd(), 'dist/client');
  console.log('Serving static files from:', staticPath);
  app.use(express.static(staticPath));

  // Import and use the Astro handler
  import('../dist/server/entry.mjs')
    .then(({ handler }) => {
      // Let Astro handle all other routes (must be after API routes)
      app.use(handler);
    })
    .catch(err => {
      console.error('Failed to load Astro handler:', err);
      process.exit(1);
    });
}

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/hello`);
});