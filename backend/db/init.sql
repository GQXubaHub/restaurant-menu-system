BEGIN TRANSACTION;

CREATE TABLE dishes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price REAL NOT NULL,
  image_url TEXT NOT NULL
);

CREATE TABLE drinks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price REAL NOT NULL,
  image_url TEXT NOT NULL
);

CREATE TABLE ratings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_type TEXT NOT NULL,
  item_id INTEGER NOT NULL,
  score INTEGER NOT NULL CHECK(score >= 1 AND score <= 5),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO dishes (name, description, price, image_url) VALUES
  ('Margherita Pizza', 'Classic tomato, mozzarella, fresh basil, and olive oil.', 12.5, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'),
  ('Seared Salmon', 'Pan-seared salmon with lemon butter and roasted vegetables.', 18.0, 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'),
  ('Burrata Salad', 'Creamy burrata, heirloom tomatoes, arugula, and balsamic glaze.', 11.25, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836');

INSERT INTO drinks (name, description, price, image_url) VALUES
  ('Espresso Martini', 'Vodka, espresso, coffee liqueur, and simple syrup.', 10.0, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80'),
  ('Sparkling Lemonade', 'Fresh lemon, mint, and sparkling water.', 5.5, 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=800&q=80'),
  ('Chai Latte', 'Warm black tea with spices and steamed milk.', 6.0, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93');

INSERT INTO ratings (item_type, item_id, score) VALUES
  ('dish', 1, 5),
  ('dish', 1, 4),
  ('dish', 2, 5),
  ('drink', 1, 4),
  ('drink', 2, 5);

COMMIT;
