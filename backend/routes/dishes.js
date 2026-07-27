import express from 'express';
import db from '../db/database.js';

const router = express.Router();
const itemType = 'dish';

function buildSearchQuery(search) {
  if (!search) {
    return { sql: 'SELECT * FROM dishes', params: [] };
  }

  const q = `%${search.trim().toLowerCase()}%`;
  return {
    sql: 'SELECT * FROM dishes WHERE LOWER(name) LIKE ? OR LOWER(description) LIKE ?',
    params: [q, q]
  };
}

function getRatingForItem(itemId) {
  const rating = db.prepare(
    `SELECT COUNT(*) AS count, AVG(score) AS average FROM ratings WHERE item_type = ? AND item_id = ?`
  ).get(itemType, itemId);
  return {
    average: rating.average === null ? 0 : Number(rating.average.toFixed(1)),
    count: rating.count
  };
}

router.get('/', (req, res) => {
  const { search } = req.query;
  const { sql, params } = buildSearchQuery(search);
  const items = db.prepare(sql).all(...params);
  const itemsWithRating = items.map((item) => ({ ...item, rating: getRatingForItem(item.id) }));
  res.json(itemsWithRating);
});

router.post('/', (req, res) => {
  const { name, description, price, image_url } = req.body;
  if (!name || !description || !price || !image_url) {
    return res.status(400).json({ error: 'Missing required dish fields.' });
  }
  const result = db.prepare(
    'INSERT INTO dishes (name, description, price, image_url) VALUES (?, ?, ?, ?)'
  ).run(name, description, price, image_url);
  const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ ...dish, rating: getRatingForItem(dish.id) });
});

router.get('/:id', (req, res) => {
  const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
  if (!dish) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  res.json({ ...dish, rating: getRatingForItem(dish.id) });
});

router.put('/:id', (req, res) => {
  const { name, description, price, image_url } = req.body;
  const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
  if (!dish) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  db.prepare(
    'UPDATE dishes SET name = ?, description = ?, price = ?, image_url = ? WHERE id = ?'
  ).run(name ?? dish.name, description ?? dish.description, price ?? dish.price, image_url ?? dish.image_url, req.params.id);
  const updated = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
  res.json({ ...updated, rating: getRatingForItem(updated.id) });
});

router.delete('/:id', (req, res) => {
  const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
  if (!dish) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  db.prepare('DELETE FROM dishes WHERE id = ?').run(req.params.id);
  db.prepare('DELETE FROM ratings WHERE item_type = ? AND item_id = ?').run(itemType, req.params.id);
  res.status(204).end();
});

router.post('/:id/rate', (req, res) => {
  const score = Number(req.body.score);
  if (!score || score < 1 || score > 5) {
    return res.status(400).json({ error: 'Rating score must be between 1 and 5.' });
  }
  const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
  if (!dish) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  db.prepare('INSERT INTO ratings (item_type, item_id, score) VALUES (?, ?, ?)').run(itemType, req.params.id, score);
  res.json(getRatingForItem(req.params.id));
});

export default router;
