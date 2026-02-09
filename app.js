import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
// import productRoutes from './routes/listRoutes.js'; 

const app = express();
dotenv.config();

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});


export default app;