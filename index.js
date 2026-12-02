import express from 'express';
import himriApplication from './server/index.js';

const app = express();
app.disable('x-powered-by');
app.use(himriApplication);

export default app;
