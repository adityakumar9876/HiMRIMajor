
import express from 'express';
import himriApplication from './server/index.js';

const app = express();

app.disable('x-powered-by');

// Serve the Vite-built homepage.
app.get('/', (_req, res) => {
  return res.redirect(302, '/index.html');
});

// Preserve all existing API routes.
app.use(himriApplication);

export default app;
