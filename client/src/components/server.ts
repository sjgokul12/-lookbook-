import express from 'express';
import setupRoutes from './routes';

const app = express();

// Add these middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup routes
setupRoutes(app);

// ... rest of your server code