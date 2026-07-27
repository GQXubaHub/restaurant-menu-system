import express from 'express';
import cors from 'cors';
import dishesRouter from './routes/dishes.js';
import drinksRouter from './routes/drinks.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/dishes', dishesRouter);
app.use('/api/drinks', drinksRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'restaurant-menu-api' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend listening at http://localhost:${PORT}`);
});
