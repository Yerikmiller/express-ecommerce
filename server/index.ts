import express from 'express';
import { handler as astroHandler } from '../dist/server/entry.mjs';

const PORT = 3001;
const app = express();

// Middleware
app.use(express.json());

// Astro frontend
app.use(astroHandler);

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});