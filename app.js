import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import productRoutes from './routes/product.routes.js'; 

const app = express();
dotenv.config();

connectDB();

app.use(express.json());

app.use('/products', productRoutes);

export default app;