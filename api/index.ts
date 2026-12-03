import 'dotenv/config';
import express from 'express';
import { createApiApp } from '../src/server/createApiApp';

const app = express();
app.use((req, _res, next) => {
  if (req.url && !req.url.startsWith('/api')) {
    req.url = req.url.startsWith('/') ? `/api${req.url}` : `/api/${req.url}`;
  }
  next();
});
app.use(createApiApp());

export default app;
