import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import cors from 'cors'; 
import path from 'path';

dotenv.config({ path: './backend/.env' });

const PORT = process.env.PORT || 5000;

const app = express();

// ✅ Enable CORS
app.use(cors({
  origin: 'http://localhost:5173',  // frontend URL
  credentials: true
}));

app.use(express.json());

app.use('/api/users', authRoutes);
app.use('/api/notes', notesRoutes);


const __dirname = path.resolve();
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'frontend', 'dist')));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
  });
}

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

